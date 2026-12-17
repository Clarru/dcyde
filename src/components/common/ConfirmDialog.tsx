import { Dialog } from './Dialog';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  danger?: boolean;
}

export function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  danger,
}: ConfirmDialogProps) {
  if (!isOpen) return null;
  return (
    <Dialog title={title} onClose={onCancel} variant="confirm">
      <p>{message}</p>
      <div className="form-actions">
        <button className="action" data-initial-focus onClick={onCancel}>
          {cancelText}
        </button>
        <button className={danger ? 'action danger' : 'action primary'} onClick={onConfirm}>
          {confirmText}
        </button>
      </div>
    </Dialog>
  );
}
