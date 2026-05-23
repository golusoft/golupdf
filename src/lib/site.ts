export const siteConfig = {
  name: "GoluPDF",
  shortName: "GoluPDF",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://golupdf.com",
  ogImage: "/og.png",
  description:
    "GoluPDF is the all-in-one PDF toolkit. Compress, merge, split, convert, and edit PDF files online — fast, secure, and 100% free.",
  keywords: [
    "PDF tools",
    "compress PDF",
    "merge PDF",
    "split PDF",
    "PDF to Word",
    "PDF converter",
    "edit PDF online",
    "free PDF tools",
  ],
  author: "GoluPDF Team",
  twitter: "@golupdf",
  email: "support@golupdf.com",
  links: {
    twitter: "https://twitter.com/golupdf",
    github: "https://github.com/golusoft/golupdf",
  },
};

export type SiteConfig = typeof siteConfig;
