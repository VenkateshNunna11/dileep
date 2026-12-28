export default function Logo({ footer = false }) {
  return (
    <a
      href={import.meta.env.BASE_URL}
      className={
        footer ? "flex items-center gap-3" : "mr-auto flex items-center gap-3"
      }
      aria-label="EuroStep Germany home"
    >
      <span
        className={`grid h-[50px] w-[58px] shrink-0 place-items-center rounded-[14px] ${footer ? "bg-white" : "bg-[#f7f9fc]"}`}
        aria-hidden="true"
      >
        <svg
          className="h-10 w-[51px] overflow-visible fill-none [&_circle]:fill-gold-500"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 76 56"
          role="img"
        >
          <path
            className="stroke-brand-900 stroke-[5]"
            d="M7 39C19 12 47 5 69 31"
          />
          <path
            className="stroke-[#184985] stroke-[3]"
            d="M14 40C25 21 45 17 61 33"
          />
          <path
            className="stroke-brand-900 stroke-[3.5]"
            d="M7 40C28 37 49 34 69 31"
          />
          <path
            className="stroke-[#184985] stroke-2"
            d="M24 27v10M35 20v16M47 19v15M58 24v9"
          />
          <circle cx="17" cy="25" r="2" />
          <circle cx="25" cy="18" r="2" />
          <circle cx="34" cy="14" r="2" />
          <circle cx="44" cy="14" r="2" />
          <circle cx="53" cy="17" r="2" />
          <g>
            <path className="fill-neutral-900" d="M54 3h16v4H54z" />
            <path className="fill-germany-red" d="M54 7h16v4H54z" />
            <path className="fill-germany-yellow" d="M54 11h16v4H54z" />
          </g>
        </svg>
      </span>
      <span className="leading-none">
        <strong
          className={`block font-display text-[17px] font-black tracking-[-.02em] ${footer ? "text-white" : "text-brand-900"}`}
        >
          EuroStep
        </strong>
        <small
          className={`mt-1.5 block text-[10px] font-bold tracking-[.3em] ${footer ? "text-gold-400" : "text-gold-600"}`}
        >
          GERMANY
        </small>
      </span>
    </a>
  );
}
