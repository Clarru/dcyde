import { useId, useLayoutEffect, useRef, type ReactNode } from 'react';
import { Portal } from './Portal';
import { X } from 'lucide-react';

interface DialogProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
  variant?: 'form' | 'help' | 'drawer' | 'confirm';
}

export function Dialog({ title, onClose, children, variant = 'form' }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    dialog.querySelector<HTMLElement>('[data-initial-focus]')?.focus();
    return () => dialog.close();
  }, []);

  return (
    <Portal>
      <dialog
        ref={ref}
        aria-labelledby={titleId}
        className={`dialog dialog-${variant}`}
        onCancel={onClose}
        onClick={(event) => {
          if (variant === 'drawer' && event.target === ref.current) onClose();
        }}
      >
        <div className="dialog-content">
          <div className="dialog-heading">
            <h2 id={titleId}>{title}</h2>
            <button type="button" className="close-button" aria-label="Close" onClick={onClose}>
              <X size={19} />
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </Portal>
  );
}
