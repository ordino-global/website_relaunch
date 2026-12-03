import type { Metadata } from "next";
import { company, contactEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How Ordino Global Ltd collects, uses, stores and protects personal data on this website and through the platform.",
};

const sections = [
  {
    title: "1. Who we are",
    paragraphs: [
      `${company.name} (“Ordino”, “we”, “us”, “our”) is a UK-based technology company providing middleware and data-processing services to businesses. This privacy policy explains how we collect, use, store and protect personal data when individuals visit our public website, or when their information is processed through our platform as part of services provided to our customers.`,
      "We are committed to protecting personal data and complying with the UK GDPR, EU GDPR where it applies, and the Data Protection Act 2018.",
      `Ordino Global Ltd is registered in England and Wales, company number ${company.number}, at ${company.address}. Email: ${contactEmail}.`,
      "Ordino acts as a data controller for personal data collected through our website and for the limited personal data processed through our middleware platform.",
    ],
  },
  {
    title: "2. Personal data we collect",
    paragraphs: [
      "When you visit the website we may collect technical information such as IP address, browser type, device information and pages visited, via standard server logs or privacy-respecting analytics if they are used. If you contact us, we receive what you choose to send: your email address, your name if you provide it, and your message.",
      "We do not use cookies for advertising or tracking unless we say so explicitly.",
      "When a customer uses the platform, they may send limited personal data so the service can run. That typically means an account email address and guest nicknames or identifiers. We do not collect or process special-category data. We do not profile users, track behaviour, or enrich data.",
    ],
  },
  {
    title: "3. How we use personal data",
    paragraphs: [
      "Website and contact enquiries are used to reply, to provide information about our services, and to keep the website secure and performing. The lawful basis is legitimate interests, or consent if you opt in to ongoing communication.",
      "Platform data is used to provide the service to our customers, to keep the system functional, logged and secure, and to support account-level operations the customer asks for. The lawful basis is contract, or legitimate interests in operating a secure platform. We do not use this data for marketing or unrelated purposes.",
    ],
  },
  {
    title: "4. How we share personal data",
    paragraphs: [
      "We share personal data only with trusted sub-processors who help us operate the platform and the website, such as cloud hosting, email delivery, and logging or monitoring tools. They are bound by contractual data-protection obligations. We do not sell personal data.",
    ],
  },
  {
    title: "5. International transfers",
    paragraphs: [
      "If personal data is transferred outside the UK or EU, we put appropriate safeguards in place, such as the UK International Data Transfer Agreement, EU Standard Contractual Clauses, or an adequacy decision.",
    ],
  },
  {
    title: "6. Data retention",
    paragraphs: [
      "Contact enquiries are typically kept for 12 months. Platform data is kept for the period our customer requires, or as the contract defines. Logs and security data are kept for operational and security purposes, usually 30 to 180 days. Data is securely deleted when it is no longer required.",
    ],
  },
  {
    title: "7. Your rights",
    paragraphs: [
      "Under UK and EU GDPR you can ask to access your personal data, correct it, delete it, object to processing, restrict processing, or receive it in a portable form.",
      `If your data was processed on behalf of one of our customers, we may direct the request to that customer, who is also a data controller. To exercise your rights, email ${contactEmail}.`,
    ],
  },
  {
    title: "8. Security",
    paragraphs: [
      "We use measures appropriate to the risk, including encryption in transit and at rest, access controls and MFA, audit logging, secure development and deployment, and regular backups. No system is perfectly secure. We work to keep a high standard of protection.",
    ],
  },
  {
    title: "9. Sub-processors",
    paragraphs: [
      "A current list of sub-processors is available on request, or in our data processing agreement.",
    ],
  },
  {
    title: "10. Changes to this policy",
    paragraphs: [
      "We may update this policy. The latest version will be published on this page. Last updated 15 April 2026.",
    ],
  },
  {
    title: "11. Contact us",
    paragraphs: [
      `${company.name}, ${company.address}. Email: ${contactEmail}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <p className="text-sm font-bold text-eyebrow">Ordino Global Ltd</p>
      <h1 className="mt-2 text-4xl font-medium text-foreground">Privacy policy</h1>
      <p className="mt-3 text-sm text-muted-foreground">Last updated 15 April 2026</p>
      <div className="mt-10 space-y-8">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-xl font-bold text-foreground">{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
