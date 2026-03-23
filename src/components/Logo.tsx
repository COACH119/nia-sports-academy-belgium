export function Logo({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="48" stroke="#C5A059" strokeWidth="2" fill="#050505" />
      <path d="M50 10 L90 30 L90 70 L50 90 L10 70 L10 30 Z" stroke="#FF2D55" strokeWidth="2" fill="none" />
      <text x="50" y="55" fontFamily="Cinzel" fontSize="24" fill="#ffffff" textAnchor="middle" fontWeight="bold">NIA</text>
      <text x="50" y="70" fontFamily="Montserrat" fontSize="8" fill="#C5A059" textAnchor="middle" letterSpacing="0.2em">BRUSSELS</text>
    </svg>
  );
}
