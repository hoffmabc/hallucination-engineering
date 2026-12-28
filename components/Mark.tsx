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
      <g
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="square"
        strokeLinejoin="miter"
      >
        <path d="M7.2 6.4V25.2" />
        <path d="M11.4 8.6V27.4" />
        <path d="M7.2 6.4L11.4 8.6" />
        <path d="M7.2 25.2L11.4 27.4" />
        <path d="M20.6 6.4V25.2" />
        <path d="M24.8 8.6V27.4" />
        <path d="M20.6 6.4L24.8 8.6" />
        <path d="M20.6 25.2L24.8 27.4" />
        <path d="M11.4 15.6H20.6" />
        <path d="M11.4 18.8H20.6" />
        <path d="M7.2 15.6L11.4 18.8" />
        <path d="M20.6 15.6L24.8 18.8" />
        <path d="M11.4 8.6L20.6 6.4" />
      </g>
    </svg>
  );
}
