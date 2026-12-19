interface OrnamentalDividerProps {
  className?: string;
  compact?: boolean;
}

export function OrnamentalDivider({ className = '', compact = false }: OrnamentalDividerProps) {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${compact ? 'max-w-[220px]' : 'max-w-sm'} mx-auto ${className}`}
      aria-hidden="true"
    >
      <div className="h-px flex-1 gold-rule" />
      <svg
        width={compact ? 28 : 42}
        height={compact ? 14 : 20}
        viewBox="0 0 42 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 text-[#C9A45C]"
      >
        <path
          d="M21 2L24.5 10L21 18L17.5 10L21 2Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="rgba(201,164,92,0.18)"
        />
        <path
          d="M15 10C11.5 10 9.5 6.5 5 6.5C3.2 6.5 2 8 2 10C2 12 3.2 13.5 5 13.5C9.5 13.5 11.5 10 15 10Z"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <path
          d="M27 10C30.5 10 32.5 6.5 37 6.5C38.8 6.5 40 8 40 10C40 12 38.8 13.5 37 13.5C32.5 13.5 30.5 10 27 10Z"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <circle cx="21" cy="10" r="1.4" fill="#E8D6A3" />
      </svg>
      <div className="h-px flex-1 gold-rule" />
    </div>
  );
}
