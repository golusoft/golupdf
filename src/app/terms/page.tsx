import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of using GoluPDF.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="container py-12">
      <article className="prose prose-zinc mx-auto max-w-3xl dark:prose-invert">
        <h1>Terms of Service</h1>
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        <h2>Acceptable use</h2>
        <p>You agree to use GoluPDF only for lawful purposes and only with documents you own or have permission to process.</p>
        <h2>Disclaimers</h2>
        <p>
          GoluPDF is provided "as is" without warranty of any kind. We don't guarantee perfect conversion fidelity
          for all documents.
        </p>
        <h2>Limitation of liability</h2>
        <p>To the maximum extent permitted by law, GoluPDF is not liable for any indirect or consequential damages.</p>
        <h2>Changes</h2>
        <p>We may update these terms from time to time. Continued use of the site constitutes acceptance.</p>
      </article>
    </div>
  );
}
