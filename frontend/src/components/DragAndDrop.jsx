import { useDraggable, useDroppable } from '@dnd-kit/core';

// A board column that cards can be dropped on.
export function Column({ id, className, children }) {
  const { setNodeRef, isOver } = useDroppable({ id });
  return <section ref={setNodeRef} className={`${className} ${isOver ? 'ring-2 ring-emerald-500' : ''}`}>{children}</section>;
}

// A card that is dragged by its handle (mouse, touch or keyboard).
export function DragCard({ id, label, className, children }) {
  const { setNodeRef, attributes, listeners, transform } = useDraggable({ id });
  const style = transform ? { transform: `translate(${transform.x}px, ${transform.y}px)`, position: 'relative', zIndex: 20 } : undefined;
  return (
    <article ref={setNodeRef} style={style} className={className}>
      <button type="button" {...attributes} {...listeners} aria-label={`Drag ${label}`} className="w-full cursor-grab touch-none text-slate-500 text-xs">&#8942;&#8942; Drag</button>
      {children}
    </article>
  );
}
