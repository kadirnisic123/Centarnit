import { siteConfig } from "@/data/site";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: siteConfig.name,
    alternateName: "NIT",
    description: siteConfig.description,
    url: siteConfig.url,
    email: siteConfig.email,
    foundingDate: siteConfig.founded,
    telephone: siteConfig.phonePrimary,
    address: siteConfig.addresses.map((address) => ({
      "@type": "PostalAddress",
      streetAddress: address,
      addressLocality: "Novi Pazar",
      addressCountry: "RS",
    })),
    sameAs: [
      "https://riscnovipazar.rs",
      "https://www.facebook.com/ikresoft/",
    ],
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}
