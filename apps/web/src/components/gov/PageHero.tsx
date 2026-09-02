interface Props {
  kicker: string;
  title: string;
  lead?: string;
}

export function PageHero({ kicker, title, lead }: Props) {
  return (
    <section className="bg-[#001a40] text-white border-b-4 border-[#EE7203]">
      <div className="state-line-h" />
      <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        <span className="inline-block bg-[#EE7203] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white rounded-xs mb-3 shadow-xs">
          {kicker}
        </span>
        <h1 className="font-display mt-1 max-w-4xl text-3xl font-extrabold leading-tight text-white md:text-5xl tracking-tight">
          {title}
        </h1>
        {lead ? <p className="mt-4 max-w-3xl text-base md:text-lg text-slate-200 leading-relaxed">{lead}</p> : null}
      </div>
    </section>
  );
}

