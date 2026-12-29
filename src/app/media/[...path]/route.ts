import { GetObjectCommand, S3Client } from '@aws-sdk/client-s3'
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import path from 'node:path'
import { Readable } from 'node:stream'
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/**
 * Public media endpoint: streams Payload uploads from S3-compatible storage (MinIO / R2) at
 * `/media/<filename>`, with a local-disk fallback for development. Payload stores files under
 * this URL (see payload.config.ts, S3_PUBLIC_URL=/media), so blog figures, OG images and
 * image sitemap entries resolve without going through the image optimiser.
 */

const MIME_BY_EXT: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
}

type S3Config = { endpoint: string; bucket: string; accessKeyId: string; secretAccessKey: string; region: string }

let s3Client: S3Client | null = null
let s3ClientKey = ''

function getS3Config(): S3Config | null {
  const { S3_BUCKET, S3_ENDPOINT, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY } = process.env
  if (!S3_BUCKET || !S3_ENDPOINT || !S3_ACCESS_KEY_ID || !S3_SECRET_ACCESS_KEY) return null
  return {
    endpoint: S3_ENDPOINT,
    bucket: S3_BUCKET,
    accessKeyId: S3_ACCESS_KEY_ID,
    secretAccessKey: S3_SECRET_ACCESS_KEY,
    region: process.env.S3_REGION || 'us-east-1',
  }
}

function getS3Client(cfg: S3Config): S3Client {
  const key = `${cfg.endpoint}|${cfg.region}|${cfg.accessKeyId}`
  if (!s3Client || s3ClientKey !== key) {
    s3Client = new S3Client({
      endpoint: cfg.endpoint,
      region: cfg.region,
      forcePathStyle: true,
      credentials: { accessKeyId: cfg.accessKeyId, secretAccessKey: cfg.secretAccessKey },
      maxAttempts: 2,
    })
    s3ClientKey = key
  }
  return s3Client
}

function mimeFromPath(file: string): string {
  return MIME_BY_EXT[path.extname(file).toLowerCase()] || 'application/octet-stream'
}

function safeDecode(segment: string): string | null {
  try {
    return decodeURIComponent(segment)
  } catch {
    return null
  }
}

/** Reject traversal, hidden segments and anything that is not a safe media filename path. */
function resolveKey(segments: string[]): string | null {
  const parts = segments.map(safeDecode)
  if (!parts.length || parts.some((part) => !part || part === '.' || part === '..' || part.includes('\\') || part.includes('\0'))) {
    return null
  }
  const key = parts.join('/')
  if (key.startsWith('/') || key.length > 512) return null
  return key
}

function notFound() {
  return new NextResponse('Not Found', {
    status: 404,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
  })
}

export async function GET(_request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const { path: segments } = await context.params
  const key = resolveKey(segments || [])
  if (!key) return notFound()

  const cacheHeaders = {
    'Content-Type': mimeFromPath(key),
    'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
    'X-Content-Type-Options': 'nosniff',
  }

  const cfg = getS3Config()
  if (cfg) {
    try {
      const out = await getS3Client(cfg).send(new GetObjectCommand({ Bucket: cfg.bucket, Key: key }))
      if (!out.Body) return notFound()
      const body = Readable.toWeb(out.Body as Readable) as unknown as ReadableStream<Uint8Array>
      const headers = new Headers(cacheHeaders)
      if (out.ContentType) headers.set('Content-Type', out.ContentType)
      if (out.ContentLength !== undefined) headers.set('Content-Length', String(out.ContentLength))
      if (out.ETag) headers.set('ETag', out.ETag)
      if (out.LastModified) headers.set('Last-Modified', out.LastModified.toUTCString())
      return new NextResponse(body, { status: 200, headers })
    } catch (error) {
      const status = (error as { $metadata?: { httpStatusCode?: number } })?.$metadata?.httpStatusCode
      if (status === 404 || (error as { name?: string })?.name === 'NoSuchKey') return notFound()
      console.error(`[media] failed to read ${key}`, error)
      return new NextResponse('Media unavailable', { status: 502, headers: { 'Cache-Control': 'no-store' } })
    }
  }

  // Development / self-hosted without S3: serve the Payload upload folder on disk.
  const root = path.resolve(process.cwd(), 'media')
  const filePath = path.resolve(root, ...key.split('/'))
  if (!filePath.startsWith(root + path.sep)) return notFound()
  try {
    const info = await stat(filePath)
    if (!info.isFile()) return notFound()
    const body = Readable.toWeb(createReadStream(filePath)) as unknown as ReadableStream<Uint8Array>
    const headers = new Headers({ ...cacheHeaders, 'Content-Length': String(info.size) })
    return new NextResponse(body, { status: 200, headers })
  } catch {
    return notFound()
  }
}
