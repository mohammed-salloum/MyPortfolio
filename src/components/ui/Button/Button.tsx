
import { forwardRef } from 'react'

import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
  Ref,
} from 'react'

import { Link } from 'react-router-dom'

import type { LinkProps, To } from 'react-router-dom'

import './Button.css'

/* =========================
   Shared Types
========================= */

// Supported visual variants and sizes.
type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'custom'

type ButtonSize = 'sm' | 'md' | 'lg' | 'custom'

// Props shared by all supported button elements.
type ButtonBaseProps = {
  children?: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: ReactNode
  iconPosition?: 'start' | 'end'
  fullWidth?: boolean
  className?: string
}

/* =========================
   Element Types
========================= */

// Native button: supports standard button attributes.
type NativeButtonProps = ButtonBaseProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    keyof ButtonBaseProps
  > & {
    as?: 'button'
    to?: never
    href?: never
  }

// External anchor: requires an href.
type AnchorButtonProps = ButtonBaseProps &
  Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    keyof ButtonBaseProps
  > & {
    as: 'a'
    href: string
    to?: never
  }

// React Router link: requires a destination.
type RouterButtonProps = ButtonBaseProps &
  Omit<
    LinkProps,
    keyof ButtonBaseProps | 'to'
  > & {
    as: 'link'
    to: To
    href?: never
  }

// Discriminated union ensures that each element
// receives only its corresponding properties.
type ButtonProps =
  | NativeButtonProps
  | AnchorButtonProps
  | RouterButtonProps

/* =========================
   Button Content
========================= */

// Keeps icon positioning consistent across all button types.
function ButtonContent({
  children,
  icon,
  iconPosition,
}: Pick<
  ButtonBaseProps,
  'children' | 'icon' | 'iconPosition'
>): React.JSX.Element {
  return (
    <>
      {icon && iconPosition !== 'end' && (
        <span className="ui-button-icon" aria-hidden="true">
          {icon}
        </span>
      )}

      {children}

      {icon && iconPosition === 'end' && (
        <span className="ui-button-icon" aria-hidden="true">
          {icon}
        </span>
      )}
    </>
  )
}

/* =========================
   Class Names
========================= */

// Builds the shared class list from the visual props.
function getButtonClassName(
  variant: ButtonVariant,
  size: ButtonSize,
  fullWidth: boolean,
  className?: string,
): string {
  return [
    'ui-button',
    `ui-button--${variant}`,
    `ui-button--${size}`,
    fullWidth ? 'ui-button--full-width' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')
}

/* =========================
   Button
========================= */

// Supports native buttons, external links, and React Router links.
// The forwarded ref points to the underlying HTML element.
const Button = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(function Button(props, ref) {
  /* =========================
     React Router Link
  ========================= */

  if (props.as === 'link') {
    const {
      to,
      children,
      variant = 'custom',
      size = 'custom',
      icon,
      iconPosition = 'start',
      fullWidth = false,
      className,
      ...linkProps
    } = props

    return (
      <Link
        ref={ref as Ref<HTMLAnchorElement>}
        to={to}
        {...linkProps}
        className={getButtonClassName(
          variant,
          size,
          fullWidth,
          className,
        )}
      >
        <ButtonContent
          icon={icon}
          iconPosition={iconPosition}
        >
          {children}
        </ButtonContent>
      </Link>
    )
  }

  /* =========================
     External Anchor
  ========================= */

  if (props.as === 'a') {
    const {
      href,
      children,
      variant = 'custom',
      size = 'custom',
      icon,
      iconPosition = 'start',
      fullWidth = false,
      className,
      ...anchorProps
    } = props

    return (
      <a
        ref={ref as Ref<HTMLAnchorElement>}
        href={href}
        {...anchorProps}
        className={getButtonClassName(
          variant,
          size,
          fullWidth,
          className,
        )}
      >
        <ButtonContent
          icon={icon}
          iconPosition={iconPosition}
        >
          {children}
        </ButtonContent>
      </a>
    )
  }

  /* =========================
     Native Button
  ========================= */

  const {
    children,
    type = 'button',
    variant = 'custom',
    size = 'custom',
    icon,
    iconPosition = 'start',
    fullWidth = false,
    className,
    ...buttonProps
  } = props

  return (
    <button
      ref={ref as Ref<HTMLButtonElement>}
      type={type}
      {...buttonProps}
      className={getButtonClassName(
        variant,
        size,
        fullWidth,
        className,
      )}
    >
      <ButtonContent
        icon={icon}
        iconPosition={iconPosition}
      >
        {children}
      </ButtonContent>
    </button>
  )
})

Button.displayName = 'Button'

export default Button