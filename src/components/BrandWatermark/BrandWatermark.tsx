
import Brand from '../Brand/Brand'

import './BrandWatermark.css'

/* =========================
   Types
========================= */

interface BrandWatermarkProps {
  className?: string
}

/* =========================
   Brand Watermark
========================= */

function BrandWatermark({
  className = '',
}: BrandWatermarkProps): React.JSX.Element {
  return (
    <div
      className={`brand-watermark ${className}`.trim()}
      aria-hidden="true"
    >
      <Brand decorative />
    </div>
  )
}

export default BrandWatermark
