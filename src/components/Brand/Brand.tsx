
import { Link } from 'react-router-dom'

import './Brand.css'

/* =========================
   Types
========================= */

interface BrandProps {
  href?: string
  onClick?: () => void
  decorative?: boolean
}

/* =========================
   Brand
========================= */

function Brand({
  href = '/',
  onClick,
  decorative = false,
}: BrandProps): React.JSX.Element {
  const content = (
    <>
      <span className="brand-circle">
        <span className="brand-ms">MS</span>
      </span>

      <span className="brand-divider" />

      <span className="brand-dev">DEV</span>
    </>
  )

  if (decorative) {
    return (
      <span
        className="brand brand-decorative"
        aria-hidden="true"
      >
        {content}
      </span>
    )
  }

  return (
    <Link
      to={href}
      className="brand"
      onClick={onClick}
      aria-label="MS DEV"
    >
      {content}
    </Link>
  )
}

export default Brand
