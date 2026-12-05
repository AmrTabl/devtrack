import { useEffect, useRef } from 'react';

export default function Modal({ open, title, onClose, children }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement; // give focus back here when the modal closes
    dialogRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && closeRef.current();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      previous?.focus?.();
    };
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 px-4" onClick={onClose}>
      <div ref={dialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="modal-title" className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl space-y-4 focus:outline-none" onClick={(e) => e.stopPropagation()}>
        <h2 id="modal-title" className="font-bold text-slate-900 text-lg">{title}</h2>
        {children}
      </div>
    </div>
  );
}
