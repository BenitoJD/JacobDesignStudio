import Image from 'next/image'

/** White Jacob Design Studio logo used inside the standalone referral landing shell. */
export function LandingLogo({
  className,
  priority = false,
}: {
  className?: string
  priority?: boolean
}) {
  return (
    <Image
      src="/logo/jacob-logo-white.png"
      alt="Jacob Design Studio"
      width={432}
      height={512}
      priority={priority}
      unoptimized
      className={className ? `w-auto object-contain ${className}` : 'h-12 w-auto object-contain'}
    />
  )
}
