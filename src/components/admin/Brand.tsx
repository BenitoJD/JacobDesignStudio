import React from 'react'

/**
 * Jacob Design Studio admin brand lockup shown on the Payload login screen.
 * Styled by src/app/(payload)/custom.scss under .gw-admin-logo.
 */
export function BrandLogo() {
  return (
    <div className="gw-admin-logo" aria-label="Jacob Design Studio">
      <span className="gw-admin-logo__mark">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo/jacob-logo.png" alt="Jacob Design Studio logo" width={432} height={512} className="gw-admin-logo__img" />
      </span>
      <span className="gw-admin-logo__type">
        <span className="gw-admin-logo__name">
          Jacob <span>Design Studio</span>
        </span>
        <span className="gw-admin-logo__sub">Interior Design &amp; Build · Admin desk</span>
      </span>
    </div>
  )
}

/**
 * Compact mark used in the Payload navigation header, using the actual Jacob Design Studio logo image.
 */
export function BrandIcon() {
  return (
    <span className="gw-admin-icon" aria-label="Jacob Design Studio">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo/jacob-logo.png" alt="Jacob Design Studio logo" width={432} height={512} />
    </span>
  )
}

/**
 * Short intro rendered between the brand lockup and the login form.
 */
export function LoginIntro() {
  return (
    <div className="gw-admin-login-intro">
      <p className="gw-admin-login-intro__eyebrow">Studio operations desk</p>
      <p className="gw-admin-login-intro__copy">
        Manage design enquiries, the rooms and packages catalogue, design guides and SEO readiness from one place.
      </p>
      <ul className="gw-admin-login-intro__chips" aria-label="Admin areas">
        <li>Leads &amp; follow-ups</li>
        <li>Catalogue &amp; content</li>
        <li>SEO &amp; GEO checks</li>
      </ul>
    </div>
  )
}
