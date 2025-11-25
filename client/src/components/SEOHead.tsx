import { useEffect } from "react";

interface SEOHeadProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: string;
  structuredData?: Record<string, any>;
}

export function SEOHead({
  title,
  description,
  canonicalUrl,
  ogImage = "https://images.unsplash.com/photo-1571974599782-87624638275e?w=1200&q=80",
  ogType = "website",
  structuredData,
}: SEOHeadProps) {
  useEffect(() => {
    document.title = title;
    
    const metaTags = [
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: ogImage },
      { property: "og:type", content: ogType },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImage },
    ];

    if (canonicalUrl) {
      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement("link");
        canonicalLink.setAttribute("rel", "canonical");
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute("href", canonicalUrl);
      metaTags.push({ property: "og:url", content: canonicalUrl });
    }

    metaTags.forEach(({ name, property, content }) => {
      const attr = name ? "name" : "property";
      const value = name || property;
      let meta = document.querySelector(`meta[${attr}="${value}"]`);
      
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(attr, value!);
        document.head.appendChild(meta);
      }
      
      meta.setAttribute("content", content);
    });

    if (structuredData) {
      let script = document.getElementById('seo-structured-data');
      if (!script) {
        script = document.createElement("script");
        script.setAttribute("type", "application/ld+json");
        script.setAttribute("id", "seo-structured-data");
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(structuredData);
    }

    return () => {
      const script = document.getElementById('seo-structured-data');
      if (script) {
        script.remove();
      }
    };
  }, [title, description, canonicalUrl, ogImage, ogType, structuredData]);

  return null;
}

export const organizationStructuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Dinesh Singh Video Editing",
  "description": "Professional video editing and motion graphics services specializing in cinematic ads, storytelling reels, and high-impact social videos.",
  "url": "https://dineshsingh.com",
  "logo": "https://dineshsingh.com/favicon.png",
  "sameAs": [
    "https://instagram.com/dineshsingh",
    "https://youtube.com/dineshsingh",
    "https://linkedin.com/in/dineshsingh"
  ],
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "India"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "Customer Service",
    "email": "dinesh@videostudio.com"
  }
};

export function createVideoStructuredData(title: string, description: string, thumbnailUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "name": title,
    "description": description,
    "thumbnailUrl": thumbnailUrl,
    "uploadDate": new Date().toISOString(),
  };
}
