interface SigmaLogoProps {
  variant?: 'light' | 'dark';
  size?: 'nav' | 'footer';
  className?: string;
}

export const SIGMASOFT_LOGO_SRC = '/sigmasoft-logo.png';

export function SigmaLogo({
  size = 'nav',
  className = '',
}: SigmaLogoProps) {
  const heightClass = size === 'footer' ? 'h-20 sm:h-24' : 'h-11 sm:h-12';

  return (
    <img
      src={SIGMASOFT_LOGO_SRC}
      alt="SigmaSoft — Enterprise Technology Consulting"
      className={`${heightClass} w-auto object-contain select-none ${className}`}
    />
  );
}
