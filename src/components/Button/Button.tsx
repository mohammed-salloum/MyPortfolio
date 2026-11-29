
import {
  forwardRef,
} from 'react'

import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from 'react'

import { Link } from 'react-router-dom'

import type { LinkProps, To } from 'react-router-dom'

import './Button.css'

/* =========================
   Shared Types
========================= */

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'custom'

type ButtonSize = 'sm' | 'md' | 'lg' | 'custom'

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

type NativeButtonProps = ButtonBaseProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    keyof ButtonBaseProps
  > & {
    as?: 'button'
    to?: never
    href?: never
  }

type AnchorButtonProps = ButtonBaseProps &
  Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    keyof ButtonBaseProps
  > & {
    as: 'a'
    href: string
    to?: never
  }

type RouterButtonProps = ButtonBaseProps &
  Omit<
    LinkProps,
    keyof ButtonBaseProps | 'to'
  > & {
    as: 'link'
    to: To
    href?: never
  }

type ButtonProps =
  | NativeButtonProps
  | AnchorButtonProps
  | RouterButtonProps

/* =========================
   Button Content
========================= */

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

const Button = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(function Button(props, ref) {
  if (props.as === 'link') {
    const {
      as,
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
        ref={ref as React.Ref<HTMLAnchorElement>}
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

  if (props.as === 'a') {
    const {
      as,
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
        ref={ref as React.Ref<HTMLAnchorElement>}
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

  const {
    as,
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
      ref={ref as React.Ref<HTMLButtonElement>}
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
