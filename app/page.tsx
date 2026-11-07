import Portfolio from "@/components/psp/Portfolio";
import TextVersion from "@/components/TextVersion";
import { PERSON } from "@/lib/content";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSON.name,
  jobTitle: PERSON.role,
  email: `mailto:${PERSON.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "National University of Computing and Emerging Sciences (FAST-NUCES)" },
  sameAs: [PERSON.linkedin, PERSON.github],
  url: PERSON.site,
};

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#text-version">
        Skip to the text version
      </a>
      <main id="top">
        <h1 className="sr-only">
          {PERSON.name} — {PERSON.role}
        </h1>
        <Portfolio />
      </main>
      <TextVersion />
      <noscript
        dangerouslySetInnerHTML={{
          __html:
            "<style>.psp{display:none!important}.textver{position:static!important;width:auto!important;height:auto!important;clip:auto!important;clip-path:none!important;white-space:normal!important;overflow:visible!important}body{overflow:auto!important}</style>",
        }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
