export type Humor = "feliz" | "triste" | "dormindo";

type Props = {
  humor: Humor;
  batom: string;
  sombra: string;
  esmalte: string;
  className?: string;
};

export default function Vampira({ humor, batom, sombra, esmalte, className }: Props) {
  const dormindo = humor === "dormindo";
  return (
    <svg viewBox="0 0 200 268" className={className} style={{ width: "100%", height: "auto", display: "block" }}>
      <ellipse cx="100" cy="252" rx="62" ry="9" fill="#0A0511" opacity=".55" />

      {/* cabelo de tras */}
      <path
        d="M100 10C58 10 44 46 44 84v72c0 0 10-12 14-34 3-18-2-32-2-46 0-28 20-40 44-40s44 12 44 40c0 14-5 28-2 46 4 22 14 34 14 34V84c0-38-14-74-56-74z"
        fill="#150C22"
      />

      {/* gola da capa */}
      <path d="M72 126 60 82l34 26z" fill="#A97BFF" />
      <path d="M128 126l12-44-34 26z" fill="#A97BFF" />

      {/* capa */}
      <path d="M100 104c-28 4-44 62-52 138h34c-4-58 4-104 18-118z" fill="#A97BFF" />
      <path d="M100 104c28 4 44 62 52 138h-34c4-58-4-104-18-118z" fill="#A97BFF" />

      {/* vestido */}
      <path
        d="M100 108c-18 4-27 54-31 108l13 14 11-15 11 16 11-16 11 15 13-14c-4-54-13-104-31-108z"
        fill="#FF3D77"
      />
      <path d="M100 108c-9 2-15 14-18 30h36c-3-16-9-28-18-30z" fill="#150C22" opacity=".22" />

      {/* bracos */}
      <path d="M78 124c-14 12-22 32-24 52" stroke="#F7EFFA" strokeWidth="13" strokeLinecap="round" fill="none" />
      <path d="M122 124c14 12 22 32 24 52" stroke="#F7EFFA" strokeWidth="13" strokeLinecap="round" fill="none" />
      <circle cx="54" cy="180" r="11" fill="#F7EFFA" />
      <circle cx="146" cy="180" r="11" fill="#F7EFFA" />
      <ellipse cx="49" cy="187" rx="3" ry="4" fill={esmalte} transform="rotate(-20 49 187)" />
      <ellipse cx="56" cy="190" rx="3" ry="4" fill={esmalte} transform="rotate(-8 56 190)" />
      <ellipse cx="63" cy="188" rx="3" ry="4" fill={esmalte} transform="rotate(6 63 188)" />
      <ellipse cx="151" cy="187" rx="3" ry="4" fill={esmalte} transform="rotate(20 151 187)" />
      <ellipse cx="144" cy="190" rx="3" ry="4" fill={esmalte} transform="rotate(8 144 190)" />
      <ellipse cx="137" cy="188" rx="3" ry="4" fill={esmalte} transform="rotate(-6 137 188)" />

      {/* pescoco */}
      <rect x="90" y="94" width="20" height="20" rx="8" fill="#F7EFFA" />

      {/* orelhas pontudas */}
      <path d="M56 62 44 48l14-4z" fill="#F7EFFA" />
      <path d="M144 62l12-14-14-4z" fill="#F7EFFA" />

      {/* rosto */}
      <ellipse cx="100" cy="66" rx="46" ry="45" fill="#F7EFFA" />

      {/* franja com bico de viuva */}
      <path d="M100 22c-27 0-45 14-47 38 9-15 26-22 47-22s38 7 47 22c-2-24-20-38-47-38z" fill="#150C22" />
      <path d="M100 58 88 34h24z" fill="#150C22" />

      {/* sombra dos olhos */}
      <path d="M68 58q13-13 26-1" stroke={sombra} strokeWidth="7" strokeLinecap="round" fill="none" opacity=".85" />
      <path d="M106 57q13-12 26 1" stroke={sombra} strokeWidth="7" strokeLinecap="round" fill="none" opacity=".85" />

      {/* olhos */}
      {dormindo ? (
        <>
          <path d="M70 72q11 10 22 0" stroke="#150C22" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M108 72q11 10 22 0" stroke="#150C22" strokeWidth="4" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <g className="olhos">
          <ellipse cx="81" cy="72" rx="10" ry="12.5" fill="#150C22" />
          <ellipse cx="119" cy="72" rx="10" ry="12.5" fill="#150C22" />
          <circle cx="77.5" cy="67" r="3.6" fill="#F7EFFA" />
          <circle cx="115.5" cy="67" r="3.6" fill="#F7EFFA" />
          <circle cx="84" cy="77" r="1.8" fill="#F7EFFA" opacity=".7" />
          <circle cx="122" cy="77" r="1.8" fill="#F7EFFA" opacity=".7" />
        </g>
      )}

      {/* blush */}
      <ellipse cx="64" cy="86" rx="10" ry="6" fill="#FF3D77" opacity=".28" />
      <ellipse cx="136" cy="86" rx="10" ry="6" fill="#FF3D77" opacity=".28" />

      {/* boca */}
      {humor === "feliz" && (
        <>
          <path d="M86 90q14 18 28 0q-14 7-28 0z" fill={batom} />
          <path d="M93 93l3 8 3-8z" fill="#F7EFFA" />
          <path d="M101 93l3 8 3-8z" fill="#F7EFFA" />
        </>
      )}
      {humor === "triste" && <path d="M88 100q12-11 24 0" stroke={batom} strokeWidth="5" strokeLinecap="round" fill="none" />}
      {dormindo && <ellipse cx="100" cy="95" rx="6" ry="7" fill={batom} />}
    </svg>
  );
}
