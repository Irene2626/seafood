type StarProps = {
  size?: number;
  filled?: boolean;
  className?: string;
};

export function Star({ size = 24, filled = true, className = "" }: StarProps) {
  if (filled) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 2.25L14.945 8.231L21.5 9.09L16.75 13.59L17.89 20.13L12 16.97L6.11 20.13L7.25 13.59L2.5 9.09L9.055 8.231L12 2.25Z" />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinejoin="round"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 2.5L14.8 8.2L21 9.05L16.5 13.15L17.6 19.5L12 16.4L6.4 19.5L7.5 13.15L3 9.05L9.2 8.2L12 2.5Z" />
    </svg>
  );
}
