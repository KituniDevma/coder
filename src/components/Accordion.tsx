import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({
  title,
  children,
  defaultOpen = false,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-slate-200 last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full py-4 flex items-center justify-between text-left gap-3 hover:bg-slate-50/60 transition"
      >
        <span className="text-[15px] font-medium text-slate-800">{title}</span>
        {open ? (
          <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
        )}
      </button>
      {open && <div className="pb-4 text-[14px] text-slate-600 leading-relaxed">{children}</div>}
    </div>
  );
};
