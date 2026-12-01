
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

  // References to the dialog and its initial close control.
  const modalRef = useRef<HTMLElement>(null)

  const closeButtonRef = useRef<
    HTMLButtonElement | HTMLAnchorElement
  >(null)

  // Keeps the latest callback available to the keyboard handler.
  const onCloseRef = useRef(onClose)

  // Unique IDs connect the dialog to its accessible labels.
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

    // Save the current focus and scroll state before opening.
    const previouslyFocusedElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null

    const previousOverflow = document.body.style.overflow

    // Prevent background scrolling and focus the close button.
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    /* =========================
       Keyboard Support
    ========================= */

    const handleKeyDown = (
      event: KeyboardEvent,
    ): void => {
      // Close the dialog when Escape is pressed.
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }

      if (event.key !== 'Tab') return

      // Collect visible, enabled elements that can receive focus.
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
          !element.matches(':disabled') &&
          !element.closest('[inert], [aria-hidden="true"]')
        )
      })

      const firstElement = focusableElements[0]

      const lastElement =
        focusableElements[focusableElements.length - 1]

      // Keep focus on the dialog when no other element is available.
      if (!firstElement || !lastElement) {
        event.preventDefault()
        modal.focus()
        return
      }

      const activeElement = document.activeElement

      // Return focus to the dialog if it moves outside.
      if (!modal.contains(activeElement)) {
        event.preventDefault()

        if (event.shiftKey) {
          lastElement.focus()
        } else {
          firstElement.focus()
        }

        return
      }

      // Wrap focus from the first element to the last.
      if (
        event.shiftKey &&
        activeElement === firstElement
      ) {
        event.preventDefault()
        lastElement.focus()
        return
      }

      // Wrap focus from the last element to the first.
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
      // Restore the previous page scroll state.
      document.body.style.overflow = previousOverflow

      document.removeEventListener(
        'keydown',
        handleKeyDown,
      )

      // Return focus to the element that opened the dialog.
      if (previouslyFocusedElement?.isConnected) {
        previouslyFocusedElement.focus()
      }
    }
  }, [isOpen])

  /* =========================
     Close Modal
  ========================= */

  // Close only when the overlay itself is clicked.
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
        {/* Dialog Header */}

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

        {/* Dialog Content */}

        <div className="app-modal-body">
          {children}
        </div>

        {/* Optional Dialog Footer */}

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