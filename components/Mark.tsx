type MarkProps = {
  className?: string;
  title?: string;
};

export function Mark({ className, title }: MarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    >
      {title ? <title>{title}</title> : null}
      <rect
        x="1.25"
        y="1.25"
        width="29.5"
        height="29.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M9 8.5v15M23 8.5v15M9 16h14"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
      />
      <rect x="22.25" y="7.25" width="2.5" height="2.5" fill="currentColor" />
    </svg>
  );
}
