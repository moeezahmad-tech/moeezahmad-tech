/**
 * Technical SEO & Structured Data Utilities
 */

export function getBaseUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_BASE_URL;
  if (envUrl) {
    return envUrl.replace(/\/+$/, "");
  }
  return "https://moeezahmad.dev";
}

export interface BreadcrumbItem {
  name: string;
  item: string;
}

export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  const baseUrl = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: crumb.name,
      item: crumb.item.startsWith("http") ? crumb.item : `${baseUrl}${crumb.item}`,
    })),
  };
}

export function generatePersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Moeez Ahmad",
    jobTitle: "Full-Stack AI Engineer",
    description:
      "Full-Stack AI Engineer and CEO of TechKreative in Lahore, Pakistan. Builds scalable websites, AI-powered tools, and automation systems.",
    url: "https://moeezahmad.techkreative.com/",
    image: "https://moeezahmad.techkreative.com/images/me.png",
    worksFor: {
      "@type": "Organization",
      name: "TechKreative",
      url: "https://techkreative.com/",
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "University of Engineering and Technology, Lahore",
    },
    knowsAbout: [
      "Full-Stack Development",
      "AI Engineering",
      "Automation Systems",
      "Next.js",
      "SEO",
    ],
    sameAs: [
      "https://www.linkedin.com/in/moeezahmad-tech/",
      "https://github.com/moeezahmad-tech",
      "https://www.youtube.com/@moeezahmad.techkreative",
      "https://www.instagram.com/moeezahmad.tech/",
      "https://www.facebook.com/moeezahmad.tech",
      "https://www.tiktok.com/@moeezahmad.tech",
    ],
  };
}

export function generateWebSiteSchema() {
  const baseUrl = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    url: baseUrl,
    name: "Moeez Ahmad — Portfolio",
    description:
      "Official portfolio of Moeez Ahmad — Full-Stack AI Engineer and CEO of TechKreative.",
    publisher: {
      "@id": `${baseUrl}/#person`,
    },
    inLanguage: "en-US",
  };
}

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "TechKreative",
    url: "https://www.techkreative.com/",
    logo: "https://www.techkreative.com/images/logo.png",
    founders: [
      {
        "@type": "Person",
        name: "Tayyaba Khan",
      },
      {
        "@type": "Person",
        name: "Moeez Ahmad",
      },
    ],
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      value: 8,
    },
    areaServed: "Global",
  };
}

