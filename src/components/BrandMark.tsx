type BrandMarkProps = {
  className?: string
}

function BrandMark({ className }: BrandMarkProps) {
  return (
    <img
      alt=""
      aria-hidden="true"
      className={className}
      height="42"
      src="/monogram.svg"
      width="42"
    />
  )
}

export default BrandMark
