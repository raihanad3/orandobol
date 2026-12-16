import { useEffect, useRef, type ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface NativeDialogProps {
  open: boolean;
  onClose: () => void;
  ariaLabelledBy: string;
  className?: string;
  children: ReactNode;
}

/**
 * Accessible native HTML <dialog> wrapper following modern web standards:
 * uses showModal(), native Esc handling, backdrop overscroll containment,
 * and closedby="any" with a pointer-outside fallback for older browsers.
 */
export function NativeDialog({
  open,
  onClose,
  ariaLabelledBy,
  className,
  children,
}: NativeDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const isOutsideDialog = (e: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={ariaLabelledBy}
      {...({ closedby: 'any' } as Record<string, string>)}
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.returnValue = '';
        }
        onClose();
      }}
      onPointerDown={(e) => {
        pressedOutsideRef.current = isOutsideDialog(e);
      }}
      onPointerUp={(e) => {
        if (
          !('closedBy' in HTMLDialogElement.prototype) &&
          pressedOutsideRef.current &&
          isOutsideDialog(e)
        ) {
          dialogRef.current?.close();
        }
        pressedOutsideRef.current = false;
      }}
      className={cn('orandobol-dialog w-full', className)}
    >
      {open ? children : null}
    </dialog>
  );
}
