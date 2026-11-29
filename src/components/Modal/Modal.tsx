import {
  useEffect,
  useId,
  useRef,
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
  children: React.ReactNode
  footer?: React.ReactNode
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

  // Keep the latest callback without restarting the modal effect.
  onCloseRef.current = onClose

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

    // Prevent background scrolling.
    document.body.style.overflow = 'hidden'

    // Move focus into the modal.
    closeButtonRef.current?.focus()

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

      const focusableElements = Array.from(
        modal.querySelectorAll<HTMLElement>(
          [
            'a[href]',
            'area[href]',
            'button:not([disabled])',
            'input:not([disabled])',
            'select:not([disabled])',
            'textarea:not([disabled])',
            '[tabindex]:not([tabindex="-1"])',
            '[contenteditable="true"]',
          ].join(','),
        ),
      ).filter((element) => {
        return (
          element.getClientRects().length > 0 &&
          !element.closest('[inert]') &&
          !element.closest('[aria-hidden="true"]')
        )
      })

      const firstElement = focusableElements[0]

      const lastElement =
        focusableElements[focusableElements.length - 1]

      // Keep focus on the dialog if there are no focusable elements.
      if (!firstElement || !lastElement) {
        event.preventDefault()
        modal.focus()
        return
      }

      const activeElement = document.activeElement

      // Handle focus moving outside the modal.
      if (!modal.contains(activeElement)) {
        event.preventDefault()

        if (event.shiftKey) {
          lastElement.focus()
        } else {
          firstElement.focus()
        }

        return
      }

      // Move backwards from the first element.
      if (
        event.shiftKey &&
        activeElement === firstElement
      ) {
        event.preventDefault()
        lastElement.focus()
        return
      }

      // Move forwards from the last element.
      if (
        !event.shiftKey &&
        activeElement === lastElement
      ) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener(
      'keydown',
      handleKeyDown,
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

      // Restore focus to the element that opened the modal.
      if (previouslyFocusedElement?.isConnected) {
        previouslyFocusedElement.focus()
      }
    }
  }, [isOpen])

  /* =========================
     Close Modal
  ========================= */

  const handleOverlayClick = (
    event: React.MouseEvent<HTMLDivElement>,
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
        {/* Header */}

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

        {/* Body */}

        <div className="app-modal-body">
          {children}
        </div>

        {/* Footer */}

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