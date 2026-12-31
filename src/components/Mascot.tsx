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
