import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Disclaimer for GoluPDF.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <div className="container py-12">
      <article className="prose prose-zinc mx-auto max-w-3xl dark:prose-invert">
        <h1>Disclaimer</h1>
        <p>
          The information and tools provided by GoluPDF are for general informational and productivity purposes
          only. While we strive for accuracy, we make no representations or warranties about the completeness or
          reliability of any information.
        </p>
        <p>
          Use of the tools is at your own discretion and risk. GoluPDF is not responsible for any damages or
          losses related to your use of the site.
        </p>
        <p>
          GoluPDF may contain affiliate links or display advertising. Clicking these links does not affect the
          price you pay.
        </p>
      </article>
    </div>
  );
}
