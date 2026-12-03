type IlluminatedCProps = {
  className?: string;
  decorative?: boolean;
};

export function IlluminatedC({
  className = "h-10 w-10",
  decorative = false,
}: IlluminatedCProps) {
  return (
    <svg
      viewBox="0 0 72 72"
      className={className}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Cezar Pedroso illuminated C mark"}
      aria-hidden={decorative ? "true" : undefined}
    >
      <rect x="3" y="3" width="66" height="66" fill="#fffcf7" stroke="#a68a50" strokeWidth="2" />
      <path d="M9 9h14M9 9v14M63 9H49M63 9v14M9 63h14M9 63V49M63 63H49M63 63V49" fill="none" stroke="#702b2b" strokeWidth="2" />
      <path d="M13 36c7-8 8-16 5-23 8 5 13 4 18-2M59 36c-7 8-8 16-5 23-8-5-13-4-18 2" fill="none" stroke="#415c68" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="16" cy="35" r="2.5" fill="#a68a50" />
      <circle cx="56" cy="37" r="2.5" fill="#a68a50" />
      <text
        x="36"
        y="53"
        textAnchor="middle"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="50"
        fontWeight="700"
        fill="#702b2b"
      >
        C
      </text>
    </svg>
  );
}
