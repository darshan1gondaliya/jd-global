import { useEffect, useRef } from 'react';

/**
 * Keyboard behaviour for a pop-up: focus moves into it when it opens, Escape closes it, and
 * focus returns to where it was. Put the ref and tabIndex={-1} on the role="dialog" element.
 * `onClose` must be a stable callback.
 */
export function useDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      opener?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  return ref;
}
