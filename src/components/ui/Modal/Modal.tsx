
import {
  useEffect,
  useId,
  useRef,
} from 'react'

import type {
  MouseEvent,
  ReactNode,
} from 'react'

import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'

import Button from '../Button/Button'

import './Modal.css'

/* =========================
   Types
========================= */

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  eyebrow?: string
  description?: string
  children: ReactNode
  footer?: ReactNode
}

/* =========================
   Focusable Elements
========================= */

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable="true"]',
].join(',')

function getFocusableElements(
  container: HTMLElement,
): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      FOCUSABLE_SELECTOR,
    ),
  ).filter((element) => {
    return (
      element.getClientRects().length > 0 &&
      !element.matches(':disabled') &&
      !element.closest(
        '[inert], [aria-hidden="true"], [hidden]',
      ) &&
      window.getComputedStyle(element).visibility !== 'hidden'
    )
  })
}

/* =========================
   Modal
========================= */

function Modal({
  isOpen,
  onClose,
  title,
  eyebrow,
  description,
  children,
  footer,
}: ModalProps): React.JSX.Element | null {
  const { t } = useTranslation()

  const modalRef = useRef<HTMLElement>(null)

  const closeButtonRef = useRef<
    HTMLButtonElement | HTMLAnchorElement
  >(null)

  const onCloseRef = useRef(onClose)

  const titleId = useId()
  const descriptionId = useId()

  /* =========================
     Update Close Callback
  ========================= */

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  /* =========================
     Focus & Scroll Management
  ========================= */

  useEffect(() => {
    if (!isOpen) return

    const modal = modalRef.current

    if (!modal) return

    const previouslyFocusedElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    const initialFocus =
      closeButtonRef.current ??
      getFocusableElements(modal)[0] ??
      modal

    initialFocus.focus()

    /* =========================
       Keyboard Support
    ========================= */

    const handleKeyDown = (
      event: KeyboardEvent,
    ): void => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }

      if (event.key !== 'Tab') return

      const focusableElements = getFocusableElements(modal)

      const firstElement = focusableElements[0]
      const lastElement =
        focusableElements[focusableElements.length - 1]

      if (!firstElement || !lastElement) {
        event.preventDefault()
        modal.focus()
        return
      }

      const activeElement = document.activeElement

      if (!modal.contains(activeElement)) {
        event.preventDefault()

        if (event.shiftKey) {
          lastElement.focus()
        } else {
          firstElement.focus()
        }

        return
      }

      if (
        event.shiftKey &&
        (
          activeElement === firstElement ||
          activeElement === modal
        )
      ) {
        event.preventDefault()
        lastElement.focus()
        return
      }

      if (
        !event.shiftKey &&
        activeElement === lastElement
      ) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    /* =========================
       Focus Containment
    ========================= */

    const handleFocusIn = (event: FocusEvent): void => {
      if (!modal.contains(event.target as Node)) {
        const firstElement =
          getFocusableElements(modal)[0]

        ;(firstElement ?? modal).focus()
      }
    }

    document.addEventListener(
      'keydown',
      handleKeyDown,
    )

    document.addEventListener(
      'focusin',
      handleFocusIn,
    )

    /* =========================
       Cleanup
    ========================= */

    return () => {
      document.body.style.overflow = previousOverflow

      document.removeEventListener(
        'keydown',
        handleKeyDown,
      )

      document.removeEventListener(
        'focusin',
        handleFocusIn,
      )

      if (previouslyFocusedElement?.isConnected) {
        previouslyFocusedElement.focus()
      }
    }
  }, [isOpen])

  /* =========================
     Close Modal
  ========================= */

  const handleOverlayClick = (
    event: MouseEvent<HTMLDivElement>,
  ): void => {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  /* =========================
     Render
  ========================= */

  if (!isOpen) return null

  return createPortal(
    <div
      className="app-modal-overlay"
      onMouseDown={handleOverlayClick}
    >
      <section
        ref={modalRef}
        className="app-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={
          description ? descriptionId : undefined
        }
        tabIndex={-1}
      >
        <header className="app-modal-header">
          <div className="app-modal-heading">
            {eyebrow && (
              <span className="app-modal-eyebrow">
                {eyebrow}
              </span>
            )}

            <h2 id={titleId}>
              {title}
            </h2>

            {description && (
              <p
                id={descriptionId}
                className="app-modal-description"
              >
                {description}
              </p>
            )}
          </div>

          <Button
            ref={closeButtonRef}
            type="button"
            className="app-modal-close"
            onClick={onClose}
            aria-label={t('common.close')}
          >
            <i
              className="bi bi-x-lg"
              aria-hidden="true"
            />
          </Button>
        </header>

        <div className="app-modal-body">
          {children}
        </div>

        {footer && (
          <footer className="app-modal-footer">
            {footer}
          </footer>
        )}
      </section>
    </div>,
    document.body,
  )
}

export default Modal
