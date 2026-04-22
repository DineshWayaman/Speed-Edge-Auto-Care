import { BUSINESS } from "@/lib/constants";

export default function SchemaMarkup() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: BUSINESS.name,
    image: "https://www.speededgeautocare.lk/images/logo/logo.png",
    url: "https://www.speededgeautocare.lk",
    telephone: BUSINESS.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "123 Motor Avenue",
      addressLocality: "Colombo",
      addressRegion: "Western",
      postalCode: "00500",
      addressCountry: "LK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "6.91497",
      longitude: "79.85944",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    sameAs: [BUSINESS.social.facebook, BUSINESS.social.instagram],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
