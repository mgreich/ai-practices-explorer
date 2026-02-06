interface LabelProps {
  children: React.ReactNode;
}

export function Label({ children }: LabelProps) {
  return (
    <div className="text-[9px] font-bold font-mono uppercase tracking-widest text-zinc-600 mb-1.5">
      {children}
    </div>
  );
}
