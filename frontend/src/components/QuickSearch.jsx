import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from './Modal.jsx';

// Ctrl+K (or Cmd+K) opens a quick job search. Esc closes it (handled by Modal).
export default function QuickSearch() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen(true); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  useEffect(() => { if (open) setTimeout(() => inputRef.current?.focus()); }, [open]);

  const submit = (e) => {
    e.preventDefault();
    setOpen(false);
    navigate(`/jobs?q=${encodeURIComponent(text)}`);
  };
  return (
    <Modal open={open} title="Quick job search" onClose={() => setOpen(false)}>
      <form onSubmit={submit}>
        <input ref={inputRef} value={text} onChange={(e) => setText(e.target.value)} aria-label="Search jobs" placeholder="Type and press Enter" className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm" />
      </form>
    </Modal>
  );
}
