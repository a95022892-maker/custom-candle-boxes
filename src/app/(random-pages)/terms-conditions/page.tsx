import type { Metadata } from "next";
import Link from "next/link";
import PolicyPage from "@/components/sections/policy/PolicyPage";
import type { PolicySection } from "@/types";

export const metadata: Metadata = {
  title: "Terms & Condition - Custom Candle Boxes",
  description:
    "Read the terms for ordering from Custom Candle Boxes, including artwork proofs, color matching, intellectual property, and liability.",
};

const SECTIONS: PolicySection[] = [
  {
    id: "copyright-notice",
    title: "Copyright Notice",
    content: (
      <>
        <p>
          Please acknowledge that all content, designs, and materials displayed
          on this website are the sole property of Custom Candle Boxes. Any
          modification, reproduction, republishing, or distribution of our
          content is strictly prohibited without our consent. Unauthorized use
          of our materials may result in legal action. By using this site, you
          agree to respect our ownership rights and follow these terms
          accordingly.
        </p>
      </>
    ),
  },
  {
    id: "guidelines-for-using-our-website",
    title: "Guidelines for Using Our Website",
    content: (
      <>
        <p>
          We may ask for personal or business information to process your
          orders. Some sections of the site will require you to register for an
          account. Please keep your account details, including passwords and
          sensitive information, secure. We will assume that any activity
          performed through your registered account is authorized by you.
        </p>
        <p>
          You can also read our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link> to make sure that
          everything you do aligns perfectly with our terms and conditions.
        </p>
      </>
    ),
  },
  {
    id: "artwork-printing-proofs",
    title: "Artwork & Printing Proofs",
    content: (
      <>
        <h3>Approval Requirement</h3>
        <p>
          We provide digital or physical proof for every custom order.
          Production will not begin until we receive your approval.
        </p>
        <h3>Customer Responsibility</h3>
        <p>
          You are solely responsible for verifying the accuracy of all proofs,
          including spelling, grammar, layout, and dimensions. We are not liable
          for errors in the final product that were present in the approved
          proof.
        </p>
        <h3>Color Matching</h3>
        <p>
          Due to variations in monitor settings, inks, and materials, a
          reasonable color difference between proofs and the final product is
          expected and considered acceptable within industry standards.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    content: (
      <>
        <h3>Customer Content</h3>
        <p>
          By submitting artwork, logos, or designs, you warrant that you own the
          rights to that content or have obtained all necessary permissions to
          use it. You agree to indemnify Custom Candle Boxes against any legal
          claims regarding trademark or copyright infringement.
        </p>
        <h3>Prohibited Content</h3>
        <p>
          We reserve the right to refuse orders containing material that is
          illegal, threatening, or infringing upon the rights of others.
        </p>
      </>
    ),
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    content: (
      <>
        <p>
          Our total liability for any claim, whether in contract or tort, shall
          not exceed the total invoice amount paid for the specific order in
          question. We are not liable for any indirect, incidental, or
          consequential damages.
        </p>
        <p>
          For further questions about our terms and conditions, please feel free
          to <Link href="/contact-us">contact us</Link>.
        </p>
      </>
    ),
  },
];

export default function TermsConditionsPage() {
  return (
    <PolicyPage
      breadcrumb="Terms & Conditions"
      title="Terms & Conditions"
      intro={
        <>
          By placing an order with <Link href="/">Custom Candle Boxes</Link>,
          you agree to be bound by the following terms. Please read our Terms
          &amp; Conditions below carefully.
        </>
      }
      sections={SECTIONS}
    />
  );
}
