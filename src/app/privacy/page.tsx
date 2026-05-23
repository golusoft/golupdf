import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "GoluPDF privacy policy — how we handle your data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="container py-12">
      <article className="prose prose-zinc mx-auto max-w-3xl dark:prose-invert">
        <h1>Privacy Policy</h1>
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        <p>
          GoluPDF respects your privacy. This policy explains what we collect, why, and how we keep your
          data safe. We process most workloads in your browser; files never leave your device unless a tool
          explicitly requires server-side processing.
        </p>
        <h2>What we collect</h2>
        <ul>
          <li>Anonymous usage analytics (page views, Web Vitals).</li>
          <li>Email address — only if you subscribe to our newsletter.</li>
          <li>Contact form submissions — only when you write to us.</li>
        </ul>
        <h2>What we do not collect</h2>
        <ul>
          <li>Your PDF files, images, or document contents.</li>
          <li>Your IP address as a personal identifier.</li>
          <li>Personal browsing history outside our domain.</li>
        </ul>
        <h2>Cookies</h2>
        <p>
          We use a single first-party cookie to remember your theme preference. We do not use behavioural
          tracking cookies for advertising.
        </p>
        <h2>Third parties</h2>
        <p>
          We use Google Analytics 4 in privacy-friendly mode, Vercel Analytics, and Supabase for storing
          newsletter subscriptions. None of these receive your PDF files.
        </p>
        <h2>Your rights</h2>
        <p>You can request deletion of any personal data at any time by emailing us.</p>
      </article>
    </div>
  );
}
