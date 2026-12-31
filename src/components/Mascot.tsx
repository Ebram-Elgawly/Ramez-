export function Mascot({ label }: { label: string }) {
  return (
    <svg className="mascot" viewBox="0 0 260 260" role="img" aria-label={label}>
      <circle cx="130" cy="130" r="112" className="mascot__halo" />
      <path d="M55 205c18-62 48-96 82-96 42 0 62 38 68 96" className="mascot__body" />
      <circle cx="130" cy="104" r="58" className="mascot__face" />
      <path d="M83 72c14-25 35-36 54-31 25 6 39 25 43 48-24-17-65-23-97-17Z" className="mascot__cap" />
      <circle cx="108" cy="105" r="7" className="mascot__eye" />
      <circle cx="153" cy="105" r="7" className="mascot__eye" />
      <path d="M111 132c12 11 27 11 39 0" className="mascot__smile" />
      <circle cx="88" cy="126" r="10" className="mascot__cheek" />
      <circle cx="173" cy="126" r="10" className="mascot__cheek" />
      <text x="130" y="207" textAnchor="middle" className="mascot__letter">ر</text>
      <path d="M45 164c-18-4-27-17-25-34M216 164c18-4 27-17 25-34" className="mascot__arms" />
      <circle cx="38" cy="55" r="8" className="mascot__spark" />
      <circle cx="224" cy="72" r="6" className="mascot__spark mascot__spark--gold" />
      <path d="M205 35l4 12 12 4-12 4-4 12-4-12-12-4 12-4Z" className="mascot__spark mascot__spark--gold" />
    </svg>
  );
}

/** Jamal (جمول) — main companion, original SVG recreation (no standalone legacy artwork was recovered). */
export function Jamal({ label }: { label: string }) {
  return (
    <svg className="jamal" viewBox="0 0 340 300" role="img" aria-label={label}>
      <ellipse cx="170" cy="272" rx="118" ry="16" className="jamal__shadow" />
      <path d="M92 238c-8-58 8-104 44-128 14-34 44-52 78-48 40 5 62 38 58 82 14 24 16 58 6 94l-22 0c4-30 2-52-8-70-34 16-78 16-112 0-10 18-14 42-12 70Z" className="jamal__body" />
      <path d="M128 128c18-30 48-44 82-38 28 5 46 24 50 50-36-18-92-22-132-12Z" className="jamal__blanket" />
      <path d="M226 92c4-30 22-52 48-58 20-5 38 8 42 28 3 16-8 30-26 34l-34 8c-6 16-18 28-34 32" className="jamal__neck" />
      <ellipse cx="278" cy="70" rx="36" ry="27" className="jamal__head" />
      <circle cx="268" cy="62" r="6" className="jamal__eye" />
      <path d="M296 78c8 7 18 7 26 0" className="jamal__smile" />
      <circle cx="306" cy="72" r="3" className="jamal__nostril" />
      <path d="M262 42c-4-14 2-26 14-32M286 36c2-14 12-24 26-26" className="jamal__ears" />
      <path d="M252 30c16-12 38-14 56-4l-6 16c-16-7-34-7-50 2Z" className="jamal__cap" />
      <circle cx="282" cy="18" r="9" className="jamal__pompom" />
      <path d="M118 238l-6 34M238 238l8 34" className="jamal__legs" />
      <text x="178" y="196" textAnchor="middle" className="jamal__letter">ج</text>
      <path d="M52 84l5 15 15 5-15 5-5 15-5-15-15-5 15-5Z" className="jamal__spark" />
      <circle cx="316" cy="150" r="7" className="jamal__spark jamal__spark--coral" />
    </svg>
  );
}
