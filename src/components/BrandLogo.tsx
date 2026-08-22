interface BrandLogoProps {
  className?: string
  priority?: boolean
}

export function BrandLogo({ className = '', priority = false }: BrandLogoProps) {
  return (
    <span className={`brand-logo ${className}`.trim()}>
      <img
        src="/cat-car-care-logo-original.jpg"
        alt="Cat Car Care — Mobile Auto Detailing"
        fetchPriority={priority ? 'high' : 'auto'}
      />
    </span>
  )
}
