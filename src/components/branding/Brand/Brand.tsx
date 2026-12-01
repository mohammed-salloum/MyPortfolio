
import { Link } from 'react-router-dom'

import './Brand.css'

/* =========================
   Types
========================= */

// Props for the interactive and decorative brand variants.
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
  // Shared visual content used by both brand variants.
  const content = (
    <>
      <span className="brand-circle">
        <span className="brand-ms">MS</span>
      </span>

      <span className="brand-divider" />

      <span className="brand-dev">DEV</span>
    </>
  )

  // Render a non-interactive version for decorative contexts.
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

  // Render the brand as a navigation link.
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
