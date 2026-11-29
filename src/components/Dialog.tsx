import { useEffect, useRef, type ReactNode } from 'react';
import { lockScroll } from '../lib/ui';

/* Yerel <dialog>: odak tuzağı ve Esc tarayıcıdan gelir. */
export function Dialog({ open, onClose, className = '', label, children }: { open: boolean; onClose: () => void; className?: string; label: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      lockScroll(true);
      return () => lockScroll(false);
    }
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={`dlg ${className}`}
      aria-label={label}
      data-lenis-prevent
      onCancel={(e) => (e.preventDefault(), onClose())}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {open && children}
    </dialog>
  );
}

export function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="x-btn" onClick={onClick} aria-label="Kapat">
      <span>Kapat</span>
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.2" fill="none" /></svg>
    </button>
  );
}
