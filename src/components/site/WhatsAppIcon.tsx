interface WhatsAppIconProps {
  className?: string;
  size?: number;
}

/**
 * The WhatsApp glyph. Not available in lucide-react (brand logos are excluded),
 * so it lives here as a single source of truth. Inherits color via `currentColor`.
 */
export function WhatsAppIcon({ className, size = 20 }: WhatsAppIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.004 0h-.008C7.174 0 .002 7.174.002 16c0 3.5 1.128 6.744 3.046 9.376L1.05 31.4l6.232-1.992A15.9 15.9 0 0016.004 32C24.83 32 32 24.826 32 16S24.83 0 16.004 0zm9.314 22.594c-.386 1.09-1.92 1.994-3.142 2.258-.836.178-1.928.32-5.604-1.204-4.7-1.948-7.726-6.724-7.962-7.034-.226-.31-1.9-2.53-1.9-4.826s1.17-3.426 1.586-3.892c.342-.384.908-.558 1.45-.558.176 0 .334.008.476.016.416.018.626.042.9.696.342.818 1.17 2.86 1.27 3.066.102.206.204.486.066.796-.13.32-.244.46-.45.708-.206.248-.402.438-.608.704-.188.232-.4.482-.162.892.238.402 1.058 1.744 2.272 2.826 1.566 1.396 2.86 1.832 3.31 2.02.336.14.736.106 1.008-.18.346-.37.772-.984 1.206-1.59.31-.434.7-.488 1.108-.336.416.142 2.642 1.246 3.096 1.472.454.226.756.336.868.526.11.19.11 1.086-.276 2.176z" />
    </svg>
  );
}
