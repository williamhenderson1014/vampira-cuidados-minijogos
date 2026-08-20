import { PartesMorcego } from "./formas";

type Props = { tamanho?: number; className?: string };

const base = (t: number) => ({ width: t, height: t, viewBox: "0 0 24 24", fill: "none" });

export function IconeMorcego({ tamanho = 22, className }: Props) {
  return (
    <svg width={tamanho} height={(tamanho * 26) / 48} viewBox="0 0 48 26" fill="currentColor" className={className}>
      <PartesMorcego />
    </svg>
  );
}

export function IconeMoeda({ tamanho = 16, className }: Props) {
  return (
    <svg {...base(tamanho)} className={className}>
      <circle cx="12" cy="12" r="8.4" fill="#FF3D77" />
      <circle cx="12" cy="12" r="5.4" fill="none" stroke="#150C22" strokeOpacity=".38" strokeWidth="1.5" />
      <path d="M12 9.2v5.6M10.4 10.6h3.2" stroke="#150C22" strokeOpacity=".5" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function IconeTaca({ tamanho = 24, className }: Props) {
  return (
    <svg {...base(tamanho)} className={className}>
      <path d="M7 3h10l-1 6a4 4 0 0 1-8 0L7 3z" fill="currentColor" />
      <path d="M12 13v6M8.5 19.5h7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function IconeGota({ tamanho = 24, className }: Props) {
  return (
    <svg {...base(tamanho)} className={className}>
      <path d="M12 3.2c3.4 4.1 5.4 7 5.4 9.4A5.4 5.4 0 0 1 12 18a5.4 5.4 0 0 1-5.4-5.4c0-2.4 2-5.3 5.4-9.4z" fill="currentColor" />
      <circle cx="9.6" cy="12.6" r="1.3" fill="#150C22" fillOpacity=".35" />
    </svg>
  );
}

export function IconeLua({ tamanho = 24, className }: Props) {
  return (
    <svg {...base(tamanho)} className={className}>
      <path d="M20 14.4A8.2 8.2 0 0 1 9.6 4a8.4 8.4 0 1 0 10.4 10.4z" fill="currentColor" />
    </svg>
  );
}

export function IconeCama({ tamanho = 22, className }: Props) {
  return (
    <svg {...base(tamanho)} className={className}>
      <path d="M3.5 18v-9M3.5 12.5h17V18" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6.6 12.5V9.4h11v3.1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="8.4" cy="7.2" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function IconePaleta({ tamanho = 22, className }: Props) {
  return (
    <svg {...base(tamanho)} className={className}>
      <path
        d="M12 3.4c-4.9 0-8.6 3.5-8.6 8 0 4.2 3.2 6.6 6.4 6.6 1.6 0 2.1 1 1.7 2 .5.4 1.1.6 1.8.6 4 0 7.3-3.6 7.3-8.2 0-5-3.7-9-8.6-9z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="8.4" cy="9.4" r="1.3" fill="currentColor" />
      <circle cx="13" cy="7.6" r="1.3" fill="currentColor" />
      <circle cx="16.4" cy="11" r="1.3" fill="currentColor" />
    </svg>
  );
}

export function IconeBatom({ tamanho = 22, className }: Props) {
  return (
    <svg {...base(tamanho)} className={className}>
      <rect x="8.4" y="12" width="7.2" height="8.4" rx="1.6" stroke="currentColor" strokeWidth="1.7" />
      <path d="M9.8 12V6.6c0-1.4 1-2.6 2.2-2.6s2.2 1.2 2.2 2.6V12" fill="currentColor" />
    </svg>
  );
}

export function IconeAlbum({ tamanho = 22, className }: Props) {
  return (
    <svg {...base(tamanho)} className={className}>
      <rect x="4" y="3.6" width="16" height="16.8" rx="2.4" stroke="currentColor" strokeWidth="1.7" />
      <path d="M4 8.4h16M9.2 8.4v12" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="14.6" cy="14" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function IconeCoracao({ tamanho = 20, className }: Props) {
  return (
    <svg {...base(tamanho)} className={className}>
      <path d="M12 20s-7.4-4.5-7.4-9.4A4 4 0 0 1 12 8a4 4 0 0 1 7.4 2.6C19.4 15.5 12 20 12 20z" fill="currentColor" />
    </svg>
  );
}

export function IconeBolha({ tamanho = 20, className }: Props) {
  return (
    <svg {...base(tamanho)} className={className}>
      <circle cx="12" cy="12" r="7" fill="currentColor" fillOpacity=".55" />
      <circle cx="9.6" cy="9.6" r="2" fill="#F7EFFA" fillOpacity=".9" />
    </svg>
  );
}

export function IconeZeta({ tamanho = 20, className }: Props) {
  return (
    <svg {...base(tamanho)} className={className}>
      <path d="M7 6.5h9l-9 11h9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconeRelogio({ tamanho = 22, className }: Props) {
  return (
    <svg {...base(tamanho)} className={className}>
      <circle cx="12" cy="12" r="8.4" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 7.6V12l3 1.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconeCofre({ tamanho = 22, className }: Props) {
  return (
    <svg {...base(tamanho)} className={className}>
      <ellipse cx="12" cy="6.6" rx="7.4" ry="2.9" stroke="currentColor" strokeWidth="1.7" />
      <path d="M4.6 6.6v4.2c0 1.6 3.3 2.9 7.4 2.9s7.4-1.3 7.4-2.9V6.6" stroke="currentColor" strokeWidth="1.7" />
      <path d="M4.6 11.4v4.2c0 1.6 3.3 2.9 7.4 2.9s7.4-1.3 7.4-2.9v-4.2" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export function IconeEncaixe({ tamanho = 22, className }: Props) {
  return (
    <svg {...base(tamanho)} className={className}>
      <path
        d="M4.6 4.6h6v2.2a1.9 1.9 0 1 0 3.8 0V4.6h5v5h-2.2a1.9 1.9 0 1 0 0 3.8h2.2v6h-6v-2.2a1.9 1.9 0 1 0-3.8 0v2.2h-5v-15z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconeSeta({ tamanho = 18, className }: Props) {
  return (
    <svg {...base(tamanho)} className={className}>
      <path d="M5 12h14M13.4 6.4 19 12l-5.6 5.6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
