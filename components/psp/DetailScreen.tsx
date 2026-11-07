"use client";

import { useState, type RefObject } from "react";
import type { Item } from "@/lib/content";
import { Glyph, ProjectIcon } from "./Icons";

// PSP "information" screen: the XMB steps aside and the item's details fill
// the screen, title at the top left, facts as label/value rows.

type Props = {
  item: Item | null;
  scrollRef: RefObject<HTMLDivElement | null>;
};

export default function DetailScreen({ item, scrollRef }: Props) {
  // Keep showing the last item while the screen fades out.
  const [prev, setPrev] = useState<Item | null>(item);
  const [shown, setShown] = useState<Item | null>(item);
  if (item !== prev) {
    setPrev(item);
    if (item) setShown(item);
  }

  const d = shown?.detail;
  const on = !!item;

  return (
    <section className="detail" data-on={on ? "1" : "0"} aria-hidden={!on} aria-label={d?.title}>
      {shown && d && (
        <>
          <header className="detail-head">
            <span className="detail-icon" data-thumb={shown.art ? "1" : "0"}>
              {shown.art ? <ProjectIcon art={shown.art} className="thumb" /> : shown.icon ? <Glyph name={shown.icon} /> : null}
            </span>
            <div className="detail-titles">
              <h2 className="detail-title">{d.title}</h2>
              {d.subtitle && <p className="detail-subtitle">{d.subtitle}</p>}
            </div>
          </header>
          <div className="detail-scroll" ref={scrollRef} tabIndex={-1}>
            <div className="detail-body">
              {d.subtitle && <p className="d-subtitle-m">{d.subtitle}</p>}
              {d.blocks.map((b, i) => {
                switch (b.type) {
                  case "lead":
                    return (
                      <p key={i} className="d-lead">
                        {b.text}
                      </p>
                    );
                  case "facts":
                    return (
                      <dl key={i} className="d-facts">
                        {b.rows.map(([k, v]) => (
                          <div key={k} className="d-fact">
                            <dt>{k}</dt>
                            <dd>{v}</dd>
                          </div>
                        ))}
                      </dl>
                    );
                  case "bullets":
                    return (
                      <div key={i} className="d-block">
                        {b.title && <h3 className="d-h">{b.title}</h3>}
                        <ul className="d-list">
                          {b.items.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      </div>
                    );
                  case "text":
                    return (
                      <div key={i} className="d-block">
                        {b.title && <h3 className="d-h">{b.title}</h3>}
                        <p className="d-text">{b.text}</p>
                      </div>
                    );
                  case "shots":
                    return (
                      <div key={i} className="d-block">
                        {b.title && <h3 className="d-h">{b.title}</h3>}
                        <div className="d-shots" data-count={b.images.length}>
                          {b.images.map((im) => (
                            <figure key={im.src} className="d-shot">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={im.src} alt={im.alt} loading="lazy" decoding="async" />
                              <figcaption>{im.alt}</figcaption>
                            </figure>
                          ))}
                        </div>
                      </div>
                    );
                }
              })}
              {d.primary && (
                <a className="d-primary" href={d.primary.href} target="_blank" rel="noopener noreferrer" tabIndex={on ? 0 : -1}>
                  {d.primary.label} ↗
                </a>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
