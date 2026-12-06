"use client";

import { useEffect, useId, useRef, useState } from "react";

export function ExpandablePostText({ text }: { text: string }) {
  const id = useId();
  const preview = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflow, setOverflow] = useState(false);

  useEffect(() => {
    const element = preview.current;
    if (!element || expanded) return;
    const measure = () => setOverflow(element.scrollHeight > element.clientHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [expanded, text]);

  return (
    <div>
      <p ref={preview} id={id} className={`relative z-20 select-text whitespace-pre-wrap break-words text-sm leading-relaxed ${expanded ? "" : "line-clamp-10"}`}>
        {text}
      </p>
      {overflow || expanded ? (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={id}
          onClick={() => setExpanded(!expanded)}
          className="relative z-20 mt-1 py-1 text-sm font-medium text-accent hover:underline"
        >
          {expanded ? "收起全文" : "展开全文"}
        </button>
      ) : null}
    </div>
  );
}
