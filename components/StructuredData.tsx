import {
  DESCRIPTION,
  DISTRICTS,
  EMAIL,
  FAQ,
  SERVICE_NAMES,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
  TITLE,
} from "@/lib/seo";
import { phone } from "@/lib/phone";

// Google'ın işletmeyi, konumu ve hizmetleri okuyabilmesi için JSON-LD
export function StructuredData() {
  const businessId = `${SITE_URL}/#business`;
  const personId = `${SITE_URL}/#person`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": businessId,
        name: SITE_NAME,
        description: DESCRIPTION,
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image`,
        email: EMAIL,
        telephone: phone?.telUrl.replace("tel:", ""),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Antalya",
          addressRegion: "Antalya",
          addressCountry: "TR",
        },
        areaServed: [
          { "@type": "City", name: "Antalya" },
          ...DISTRICTS.map((name) => ({ "@type": "Place", name })),
        ],
        founder: { "@id": personId },
        sameAs: SOCIAL_LINKS,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Hizmetler",
          itemListElement: SERVICE_NAMES.map((name) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name,
              areaServed: "Antalya",
              provider: { "@id": businessId },
            },
          })),
        },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: SITE_NAME,
        url: SITE_URL,
        jobTitle: "Fotoğrafçı, Videographer ve Dijital Pazarlama Uzmanı",
        knowsAbout: SERVICE_NAMES,
        worksFor: { "@id": businessId },
        sameAs: SOCIAL_LINKS,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: TITLE,
        inLanguage: "tr-TR",
        publisher: { "@id": businessId },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
