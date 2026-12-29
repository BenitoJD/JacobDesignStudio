import Image from 'next/image'
import { LocalizedLink as Link } from '@/components/i18n/LocalizedLink'
import { cn } from '@/lib/format'

const LOGO_SRC = '/logo/jacob-logo.png'
const LOGO_WHITE_SRC = '/logo/jacob-logo-white.png'

/**
 * Jacob Design Studio brand mark: cyan monogram on transparent background.
 * tone="white" renders the white monogram for the dark petrol header column and dark footer bar.
 * tone="purple" keeps the historic prop name for light surfaces (white mobile header / admin).
 */
export function Logo({
  size = 'md',
  className,
  href = '/',
  priority = true,
  sizes,
  tone = 'purple',
  variant = 'mark',
}: {
  tone?: 'purple' | 'white'
  size?: 'sm' | 'md' | 'mark'
  variant?: 'mark' | 'wordmark'
  className?: string
  href?: string | null
  priority?: boolean
  sizes?: string
}) {
  const wordmark = variant === 'wordmark'
  const src = tone === 'white' ? LOGO_WHITE_SRC : LOGO_SRC
  const dims = size === 'sm' ? 'size-12' : size === 'mark' ? 'size-[54px]' : 'size-14'
  const image = (
    <Image
      src={src}
      alt="Jacob Design Studio"
      width={432}
      height={512}
      sizes={sizes}
      priority={priority}
      className={wordmark ? 'mx-auto block h-[58px] w-auto max-w-full object-contain' : 'size-full object-contain'}
    />
  )
  const classes = cn(
    'inline-flex shrink-0 items-center justify-center overflow-hidden',
    wordmark ? 'w-auto' : dims,
    className,
  )
  if (href === null) {
    return (
      <span className={classes} aria-hidden="true">
        {image}
      </span>
    )
  }
  return (
    <Link href={href} aria-label="Jacob Design Studio: Home" className={classes}>
      {image}
    </Link>
  )
}
