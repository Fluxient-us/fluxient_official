interface FluxientWordmarkProps {
  variant?: 'primary' | 'reversed';
  className?: string;
}

/**
 * Official Fluxient vector wordmark ("FLUXIENT" with #12B5A6 "XI"),
 * tightly framed to glyph bounds (x: 76.9..639.7, y: 70..141.4) for flush alignment.
 */
export function FluxientWordmark({
  variant = 'primary',
  className = 'h-5 w-auto',
}: FluxientWordmarkProps) {
  const baseFill = variant === 'reversed' ? '#FFFFFF' : '#0B1B2B';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="76 69 565 73"
      role="img"
      aria-label="Fluxient"
      className={className}
    >
      <title>Fluxient</title>
      <path
        fill={baseFill}
        d="M76.9 140.0V70.0H120.5V80.9H89.0V99.4H118.0V110.4H89.0V140.0Z"
      />
      <path
        fill={baseFill}
        d="M148.4 140.0V70.0H160.5V129.1H193.3V140.0Z"
      />
      <path
        fill={baseFill}
        d="M247.3 141.4Q238.9 141.4 232.85 138.35Q226.8 135.3 223.55 129.5Q220.3 123.7 220.3 115.7V70.0H232.3V116.0Q232.3 123.0 236.2 126.8Q240.1 130.6 247.3 130.6Q254.6 130.6 258.45 126.8Q262.3 123.0 262.3 116.0V70.0H274.3V115.7Q274.3 123.7 271.1 129.5Q267.9 135.3 261.8 138.35Q255.7 141.4 247.3 141.4Z"
      />
      <path
        fill="#12B5A6"
        d="M301.3 140.0 322.4 104.7 301.6 70.0H315.3L330.2 96.2H331.9L346.7 70.0H360.5L339.7 104.7L360.7 140.0H347.0L331.9 113.2H330.2L315.1 140.0Z"
      />
      <path fill="#12B5A6" d="M388.0 140.0V70.0H400.1V140.0Z" />
      <path
        fill={baseFill}
        d="M431.9 140.0V70.0H476.5V80.9H444.0V99.3H473.7V110.2H444.0V129.1H477.0V140.0Z"
      />
      <path
        fill={baseFill}
        d="M505.5 140.0V70.0H528.5L545.0 131.9H546.6V70.0H558.5V140.0H535.6L519.1 78.1H517.4V140.0Z"
      />
      <path
        fill={baseFill}
        d="M606.8 140.0V80.9H585.9V70.0H639.7V80.9H618.8V140.0Z"
      />
    </svg>
  );
}
