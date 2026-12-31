import type { Metadata } from "next";
import PolicyPage from "@/components/sections/policy/PolicyPage";
import { SITE } from "@/data/site";
import type { PolicySection } from "@/types";

export const metadata: Metadata = {
  title: "Privacy Policy - Custom Candle Boxes",
  description:
    "Read how Custom Candle Boxes collects, uses, and protects your personal information, and what rights you have over your data.",
};

const SECTIONS: PolicySection[] = [
  {
    id: "information-we-collect",
    title: "Information We Collect",
    content: (
      <>
        <p>
          We collect information you provide directly to us and information
          collected automatically through your use of our site.
        </p>
        <ul>
          <li>
            <strong>Personal Identifiers:</strong> Name, email address, phone
            number, and shipping/billing addresses.
          </li>
          <li>
            <strong>Business Information:</strong> Company name and job title
            (for bulk or wholesale orders).
          </li>
          <li>
            <strong>Payment Details:</strong> Credit/debit card information is
            processed securely. We do not store full card numbers on our
            servers.
          </li>
          <li>
            <strong>Technical Data:</strong> IP address, browser type, and
            device information collected via cookies for site optimization.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use-your-information",
    title: "How We Use Your Information",
    content: (
      <>
        <p>
          We use your data to provide a seamless custom packaging experience,
          including:
        </p>
        <ul>
          <li>
            <strong>Order Fulfillment:</strong> Processing transactions,
            managing shipping, and providing order updates.
          </li>
          <li>
            <strong>Customization:</strong> Ensuring your specific artwork and
            design requirements are met.
          </li>
          <li>
            <strong>Customer Support:</strong> Responding to inquiries or
            troubleshooting order issues.
          </li>
          <li>
            <strong>Marketing:</strong> Sending newsletters or promotional
            offers (only if you have opted in).
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "information-sharing",
    title: "Information Sharing",
    content: (
      <>
        <p>
          We do not sell your personal information. We only share data with
          trusted third parties necessary to run our business, such as:
        </p>
        <ul>
          <li>
            <strong>Shipping Carriers:</strong> (e.g., UPS, FedEx) to deliver
            your candle boxes.
          </li>
          <li>
            <strong>Payment Processors:</strong> To securely handle financial
            transactions.
          </li>
          <li>
            <strong>Professional Tools:</strong> Analytics providers (like
            Google Analytics) to improve our website performance.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "your-rights-choices",
    title: "Your Rights & Choices",
    content: (
      <>
        <p>
          Depending on your location, you may have the following rights
          regarding your data:
        </p>
        <ul>
          <li>
            <strong>Access &amp; Portability:</strong> Request a copy of the
            personal information we hold about you.
          </li>
          <li>
            <strong>Correction &amp; Deletion:</strong> Ask us to update
            inaccurate data or delete your personal information (subject to
            legal retention requirements).
          </li>
          <li>
            <strong>Opt-Out:</strong> Unsubscribe from marketing emails at any
            time by clicking the “Unsubscribe” link.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "data-security",
    title: "Data Security",
    content: (
      <>
        <p>
          We implement industry-standard security measures, including SSL
          encryption, to protect your data during transmission. However, no
          method of online transmission is 100% secure, and we cannot guarantee
          absolute security.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    content: (
      <>
        <p>
          Our website uses cookies to remember your cart items and analyze
          traffic. You can disable cookies in your browser settings, though some
          site features may not function correctly as a result.
        </p>
      </>
    ),
  },
  {
    id: "how-to-contact-us",
    title: "How to Contact Us?",
    content: (
      <>
        <p>
          For any questions regarding this policy or to exercise your privacy
          rights, please contact us at{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
        <p>
          We reserve the right to change our privacy policy at any time without
          prior notice. All updates will be posted on this page. Thank you.
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      breadcrumb="Privacy Policy"
      title="Privacy Policy"
      intro={
        <>
          At <strong>Custom Candle Boxes</strong>, your privacy is our priority.
          This policy outlines how we collect, use, and protect your personal
          information when you use our website or services.
        </>
      }
      sections={SECTIONS}
    />
  );
}
