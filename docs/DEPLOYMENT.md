# Deployment & Operations Runbook — Jacob Design Studio

Target: a single Ubuntu 24.04 LTS VPS (`203.57.85.52`) running Docker Compose with **Caddy** (automatic HTTPS), **PostgreSQL 18**, **MinIO** and two pinned blue/green app slots.

```
Internet → Caddy (:80/:443, automatic HTTPS, active health checks on /api/ready)
              ├─ app_blue  (10.88.0.10:3000)  ┐  blue/green slots, identical image,
              └─ app_green (10.88.0.11:3000)  ┘  one live, one idle/standby
                    ├─ postgres (internal network only, Postgres 18)
                    └─ minio    (S3-compatible media storage, internal, console on 127.0.0.1:9001)
Named volumes: pgdata · minio_data · private_files · opt_images · caddy_data · caddy_config
               (gates: host files in ./data/gates/<slot>)
CI/CD: GitHub Actions → checks + Vitest/Playwright → image on GHCR → zero-downtime deploy over SSH
Backups: daily cron on the server → ./backups/daily (DB dump + MinIO/private archive), weekly copies
```

- **Public URL:** https://jacobdesignstudio.203.57.85.52.sslip.io (sslip.io resolves the VPS IP, so Caddy can issue a Let's Encrypt certificate without any DNS work).
- **Admin:** https://jacobdesignstudio.203.57.85.52.sslip.io/admin
- **GitHub repo:** https://github.com/BenitoJD/JacobDesignStudio
- **Image:** `ghcr.io/benitojd/jacobdesignstudio:{latest,sha-<short>}`

> When `jacobdesignstudio.com` is ready, point its DNS `A` records (apex + `www`) at `203.57.85.52`, add the hostnames to `Caddyfile` (a ready-to-uncomment block is at the top of the file), update the repository variable `NEXT_PUBLIC_SITE_URL=https://jacobdesignstudio.com`, commit, and let CI build + deploy a fresh image. Then update Admin → Site Settings / SEO defaults if needed.

---

## 1. Server provisioning (already applied)

The VPS (`vm530129872`, Ubuntu 24.04.5, 1 vCPU / 2 GB RAM / 30 GB SSD) was provisioned with:

```bash
apt update && apt upgrade -y
apt install -y git curl ufw fail2ban unattended-upgrades ca-certificates cron
adduser --disabled-password --gecos 'Jacob Deploy' deploy
usermod -aG docker deploy
mkdir -p /opt/jacob && chown -R deploy:deploy /opt/jacob

# 2 GB swap (the box runs two app slots + Postgres + MinIO)
fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
echo '/swapfile none swap sw 0 0' >> /etc/fstab

# Firewall
ufw default deny incoming && ufw default allow outgoing
ufw allow 22/tcp && ufw allow 80/tcp && ufw allow 443/tcp && ufw allow 443/udp
ufw --force enable

# Docker Engine + Compose plugin (official repo)
# ... install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

# SSH: key-only authentication (PasswordAuthentication no, PermitRootLogin prohibit-password)
# fail2ban sshd jail enabled; unattended-upgrades enabled; timezone Asia/Kolkata
```

Access: `deploy@203.57.85.52` with the SSH key stored at `~/.ssh/jacob_vps` (public key installed for both `deploy` and `root`; **password login is disabled**). The original root password from the hosting panel should be rotated in the panel; it no longer grants SSH access.

---

## 2. Application layout on the VPS

```bash
# as deploy
git clone https://github.com/BenitoJD/JacobDesignStudio.git /opt/jacob
cd /opt/jacob
cp .env.example .env && nano .env      # then chmod 600 .env
```

Production `.env` (never committed; `chmod 600`, owner `deploy`):

```env
DATABASE_URL=postgres://jacob:<POSTGRES_PASSWORD>@postgres:5432/jacob
POSTGRES_DB=jacob
POSTGRES_USER=jacob
POSTGRES_PASSWORD=<openssl rand -hex 20>
PAYLOAD_SECRET=<openssl rand -hex 32>
NEXT_PUBLIC_SITE_URL=https://jacobdesignstudio.203.57.85.52.sslip.io
SITE_URL=https://jacobdesignstudio.203.57.85.52.sslip.io
SEED_ADMIN_PASSWORD=<temporary admin password — change after first login>
MINIO_ROOT_USER=jacobadmin
MINIO_ROOT_PASSWORD=<strong secret>
S3_BUCKET=jacob-media
S3_ENDPOINT=http://minio:9000
S3_REGION=us-east-1
S3_ACCESS_KEY_ID=jacobapp
S3_SECRET_ACCESS_KEY=<strong secret>
S3_PUBLIC_URL=
AGENT_CRON_SECRET=<openssl rand -hex 24>
AGENT_AUTO_PUBLISH=true
```

Optional values: `RESEND_API_KEY`, `LEADS_FROM_EMAIL`, `TINYFISH_API_KEY`, `AGENT_LLM_API_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY`, `R2_BACKUP_REMOTE`, `NEXT_PUBLIC_ENABLE_I18N=true` (Tamil/Hindi switcher; requires an LLM key in Admin → AI Agent Settings).

`NEXT_PUBLIC_*` values are baked into the image at **build time** by CI (repository variables `NEXT_PUBLIC_SITE_URL`, optional `NEXT_PUBLIC_TURNSTILE_SITE_KEY`). Re-run the workflow after changing them.

---

## 3. GitHub Actions setup

CI (`.github/workflows/ci.yml`) runs on every push / PR:

1. `checks` — `npx tsc --noEmit`, `npm run lint`, `npm run build` (DB-less, dummy `DATABASE_URL`).
2. `tests` — service Postgres 18.7 → `npm run seed` → Vitest unit + integration (`npm run test:int`) → Playwright E2E (`npm run test:e2e`, includes the 10-device responsive matrix) → uploads Playwright artifacts on failure.
3. `docker` (only on `main`) — builds the `runner` target and pushes `ghcr.io/benitojd/jacobdesignstudio:latest` and `:sha-<short>`.

Deploy (`.github/workflows/deploy.yml`) runs automatically after **CI** succeeds on `main` (via `workflow_run`), or manually from **Actions → Deploy production → Run workflow** with an `image_tag` (use a `sha-…` tag to roll back). It SSHes with the `deploy` user, runs `git fetch origin main && git reset --hard origin/main` in `/opt/jacob`, then executes `./deploy/deploy.sh <tag>`.

Repository secrets / variables configured on **BenitoJD/JacobDesignStudio**:

| Kind | Name | Value |
|---|---|---|
| Secret | `VPS_HOST` | `203.57.85.52` |
| Secret | `VPS_USER` | `deploy` |
| Secret | `VPS_SSH_KEY` | private key (`~/.ssh/jacob_vps`) whose public key is in `/home/deploy/.ssh/authorized_keys` |
| Variable | `NEXT_PUBLIC_SITE_URL` | `https://jacobdesignstudio.203.57.85.52.sslip.io` |
| Variable (optional) | `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key |
| Secret (optional) | `TINYFISH_API_KEY` | synced into `/opt/jacob/.env` on deploy |
| Secret (optional) | `AGENT_CRON_SECRET`, `AGENT_SITE_URL` | for the optional `.github/workflows/daily-blog.yml` backup trigger (skipped while the secret is absent) |

The GHCR package `ghcr.io/benitojd/jacobdesignstudio` must be **public** so the VPS can pull without credentials (the image contains no secrets — runtime secrets come from `.env`). Check with:

```bash
curl -sI https://ghcr.io/v2/benitojd/jacobdesignstudio/tags/list | head -1   # 200/401 with WWW-Authenticate → pullable after auth token
```

If it is private: GitHub → Packages → jacobdesignstudio → Package settings → Change visibility → Public (or `gh api --method PATCH /user/packages/container/jacobdesignstudio -f visibility=public`).

---

## 4. First launch & seeding (one-time)

```bash
# as deploy on the VPS
cd /opt/jacob

# 1. Start infrastructure + both app slots (first deploy is done by CI or manually):
./deploy/deploy.sh latest

# 2. Create the MinIO bucket + least-privilege app user (idempotent; reads credentials from .env)
docker compose --profile tools run --rm --entrypoint sh minio -c '
  mc alias set local http://127.0.0.1:9000 "$MINIO_ROOT_USER" "$MINIO_ROOT_PASSWORD" >/dev/null
  mc mb --ignore-existing "local/${S3_BUCKET:-jacob-media}" >/dev/null
  mc admin user info local "$S3_ACCESS_KEY_ID" >/dev/null 2>&1 || mc admin user add local "$S3_ACCESS_KEY_ID" "$S3_SECRET_ACCESS_KEY"
  mc admin policy attach local readwrite --user "$S3_ACCESS_KEY_ID"
'

# 3. Seed content + apply the homepage blocks (fresh database only — never re-run on a live database)
chmod +x deploy/*.sh
docker compose --profile tools run --rm tools npm run seed
docker compose --profile tools run --rm tools npm run seed:home

# 4. Roll a fresh deploy so both slots pick up freshly seeded caches
./deploy/deploy.sh latest
```

Notes:
- The `tools` profile builds a small maintenance image from the `/opt/jacob` checkout (deps + source, no Next build). It needs ~1–2 minutes on first build and uses the `internal` compose network with the production `.env` / MinIO.
- Seed writes all images to MinIO (`jacob-media`) and creates the admin user `admin@jacobdesignstudio.com` with password `SEED_ADMIN_PASSWORD`.
- **Change the admin password immediately** after first login (Admin → Users → account). Keep the credentials in a password manager, not in chat or git.
- Database migrations run automatically at app boot in production (`prodMigrations` in `src/payload.config.ts`).

### Verification proxies

- `caddy_test` (profile `test`, bound to `127.0.0.1:8080`) mirrors production load balancing without ACME:
  `docker compose --profile test up -d caddy_test` then `curl -fsS http://127.0.0.1:8080/api/health`.
- Public HTTPS is served by Caddy on `https://jacobdesignstudio.203.57.85.52.sslip.io` (Let's Encrypt via HTTP-01; ports 80/443 must stay open).

---

## 5. How zero-downtime deploys work

- **Two slots**: `app_blue` (10.88.0.10) and `app_green` (10.88.0.11) share the same image repo with fixed IPs on the `edge` Docker network, so Caddy's static upstreams never depend on slot DNS.
- **Health endpoints**:
  - `/api/health` — app + Postgres liveness (Docker healthcheck, deploy smoke test, uptime monitors; stays `200` while a slot drains).
  - `/api/ready` — Caddy readiness: `503` while draining (`/tmp/draining`), while a new slot is **gated** (`/app/gate/draining`, host file `./data/gates/<slot>/draining`), or when Postgres is unavailable; otherwise `200`.
- **Rollout sequence** (`deploy/deploy.sh`):
  1. Pull the new image; ensure Postgres + MinIO are running; ensure the media bucket exists.
  2. Gate the idle slot (ready → 503); start/recreate it with the new image while the live slot keeps serving all traffic.
  3. Wait for the Docker healthcheck; run an SSR smoke test directly against the new container (`/`, `/offers`, `/products`, `/admin/login`).
  4. On failure: stop the new slot, leave the live slot serving, exit non-zero (state unchanged).
  5. On success: remove the gate, gracefully reload (or start) Caddy, persist the active slot + tags in `.deploy-state`.
  6. Drain the old slot (`touch /tmp/draining`), wait 35 s for Caddy's active health check to remove it, then stop it.
- **Rollback**: run **Deploy production** with the previous `sha-…` image tag, or on the VPS `./deploy/deploy.sh sha-<previous>`. Rollback targets the idle slot, so it is also zero-downtime.
- `caddy_test` mirrors the production load-balancing config on `127.0.0.1:8080` for verification without public DNS.

---

## 6. Backups, monitoring & maintenance

```bash
# Cron (as root): daily at 02:15 UTC = 07:45 IST
15 2 * * * cd /opt/jacob && ./deploy/backup.sh >> /opt/jacob/backups/backup.log 2>&1
```

`deploy/backup.sh` dumps Postgres (custom format, verified with `pg_restore --list`), archives the MinIO data + private-files volumes (verified with `gzip -t`), writes into `backups/daily` (14-day DB retention, 7-day media, Sunday weekly copies kept 56 days). Set `R2_BACKUP_REMOTE` + rclone if offsite copies are needed.

Restore sketch:

```bash
cd /opt/jacob
docker compose stop app_blue app_green
docker compose exec -T postgres sh -c 'pg_restore -U "$POSTGRES_USER" -d "$POSTGRES_DB" --clean --if-exists' < backups/daily/jacob-<stamp>.dump
docker compose up -d app_blue app_green caddy
```

Useful checks:

```bash
docker compose ps
docker compose logs --tail 80 app_blue app_green caddy
curl -fsS https://jacobdesignstudio.203.57.85.52.sslip.io/api/health
curl -fsS https://jacobdesignstudio.203.57.85.52.sslip.io/api/ready
cat /opt/jacob/.deploy-state
```

Go-live checklist:
- [ ] CI is green (checks + tests + docker) and Deploy production succeeded.
- [ ] `https://…sslip.io/` loads with a valid Let's Encrypt certificate; `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `/feed.xml` return 200.
- [ ] `/admin` login works; admin password changed from the seeded one.
- [ ] A test lead submitted from `/contact` appears in Admin → Leads (then delete/mark it as test).
- [ ] `docker compose ps` shows postgres, minio, caddy healthy and one app slot live (the other stopped after drain).
- [ ] Backups cron installed and first backup verified.
- [ ] Optional: Resend / Turnstile / LLM keys added for email, spam protection and the daily content agent.
