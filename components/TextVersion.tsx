import { CATEGORIES, PERSON, type DetailBlock, type Item } from "@/lib/content";

// Plain, server-rendered version of everything in the XMB. It is visually
// hidden until it receives focus or is linked to (#text-version), so search
// engines, screen readers and visitors without JavaScript get the full content.

function Blocks({ blocks }: { blocks: DetailBlock[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "lead":
            return <p key={i}>{b.text}</p>;
          case "text":
            return (
              <div key={i}>
                {b.title && <h4>{b.title}</h4>}
                <p>{b.text}</p>
              </div>
            );
          case "facts":
            return (
              <dl key={i}>
                {b.rows.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            );
          case "bullets":
            return (
              <div key={i}>
                {b.title && <h4>{b.title}</h4>}
                <ul>
                  {b.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            );
          case "shots":
            return null;
        }
      })}
    </>
  );
}

function ItemSection({ item }: { item: Item }) {
  if (item.kind === "link" && item.href) {
    return (
      <li>
        <a href={item.href} {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {item.label}
          {item.sublabel ? ` — ${item.sublabel}` : ""}
        </a>
      </li>
    );
  }
  if (item.kind === "sub" && item.rows) {
    return (
      <li>
        <h3>{item.label}</h3>
        <ul>
          {item.rows.map((r) => (
            <li key={r.id}>
              {r.label}
              {r.value ? ` — ${r.value}` : ""}
            </li>
          ))}
        </ul>
      </li>
    );
  }
  const d = item.detail;
  return (
    <li>
      <article>
        <h3>{d?.title ?? item.label}</h3>
        {d?.subtitle && <p>{d.subtitle}</p>}
        {d && <Blocks blocks={d.blocks} />}
        {d?.primary && (
          <p>
            <a href={d.primary.href} target="_blank" rel="noopener noreferrer">
              {d.primary.label}
            </a>
          </p>
        )}
      </article>
    </li>
  );
}

export default function TextVersion() {
  return (
    <section id="text-version" className="textver" tabIndex={-1} aria-label="Text version of the portfolio">
      <header>
        <h2>
          {PERSON.name} — {PERSON.role}
        </h2>
        <p>
          {PERSON.location} · <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a> ·{" "}
          <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>{" "}
          ·{" "}
          <a href={PERSON.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </p>
        <p>
          <a href="#top">Back to the interactive portfolio</a>
        </p>
      </header>
      {CATEGORIES.filter((c) => c.id !== "settings").map((c) => (
        <section key={c.id} aria-labelledby={`tv-${c.id}`}>
          <h2 id={`tv-${c.id}`}>{c.label}</h2>
          <ul>
            {c.items.map((it) => (
              <ItemSection key={it.id} item={it} />
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}
