import type { Metadata } from "next";
import Link from "next/link";
import PolicyPage from "@/components/sections/policy/PolicyPage";
import type { PolicySection } from "@/types";

export const metadata: Metadata = {
  title: "Shipping Policy - Custom Candle Boxes",
  description:
    "Read how Custom Candle Boxes handles order processing, shipping carriers, tracking, returns, refunds, and order cancellation.",
};

const SECTIONS: PolicySection[] = [
  {
    id: "order-processing",
    title: "Order Processing",
    content: (
      <>
        <p>
          At Custom Candle Boxes, we strive to deliver your personalized
          packaging safely and on time.
        </p>
        <p>
          <strong>Production Turnaround:</strong> Standard production typically
          takes 8–10 business days after final artwork approval. Rush production
          is available for an additional fee and generally takes 6–8 business
          days.
        </p>
      </>
    ),
  },
  {
    id: "shipping-services",
    title: "Shipping Services",
    content: (
      <>
        <p>
          We partner with reliable shipping carriers so your orders are
          delivered safely and on time.
        </p>
        <p>Here is the list of shipping carriers we use:</p>
        <ul>
          <li>FedEx</li>
          <li>DHL</li>
          <li>UPS</li>
        </ul>
      </>
    ),
  },
  {
    id: "tracking-information",
    title: "Tracking Information",
    content: (
      <>
        <p>
          Once your order has been dispatched, we will provide you with the
          tracking ID to help you track your shipment progress in real time.
        </p>
        <p>
          <strong>Note:</strong> While we prioritize on-time delivery, delays
          may occur due to unforeseen circumstances or adverse weather.
        </p>
      </>
    ),
  },
  {
    id: "refund-return-policy",
    title: "Refund & Return Policy",
    content: (
      <>
        <p>
          Due to the highly personalized nature of our products, all
          custom-printed orders are final sale and cannot be returned or
          exchanged unless a verified manufacturing defect is present. If a
          client finds their product faulty, they must inform us within 3
          working days.
        </p>
        <h3>Damages in Transit</h3>
        <p>
          While we pack orders securely to prevent damage, we are not liable for
          products lost or damaged by the carrier. If your order arrives
          damaged, please keep all packaging materials and contact the carrier
          immediately to file a claim.
        </p>
        <h3>Defective or Incorrect Items</h3>
        <p>
          If your order has a manufacturing error (e.g., incorrect size or major
          printing defect not matching your approved proof), please notify us by
          email within 3 business days of receipt.
        </p>
        <h3>Client-Side Defects</h3>
        <p>
          If the defect is due to the client’s fault and a refund is requested:
        </p>
        <ul>
          <li>The client must return the entire order.</li>
          <li>
            The refund will be processed after deducting shipping, setup,
            printing, and billing costs.
          </li>
        </ul>
        <h3>Stock Items</h3>
        <p>
          Unprinted stock items (if applicable) may be returned within 30 days
          of delivery if they are in new, resalable condition and original
          packaging. Customers are responsible for return shipping costs and may
          incur a 15–20% restocking fee.
        </p>
      </>
    ),
  },
  {
    id: "refund-processing",
    title: "Refund Processing",
    content: (
      <>
        <p>To facilitate a reprint or refund, we require:</p>
        <ul>
          <li>Digital photographs provided as proof of the defect.</li>
          <li>A brief description of the issue.</li>
        </ul>
        <p>
          Approved refunds for stock items or defective custom orders will be
          processed to the original payment method within 3–10 business days.
        </p>
      </>
    ),
  },
  {
    id: "order-cancellation",
    title: "Order Cancellation",
    content: (
      <>
        <p>
          Once the client approves the digital proof, the order is sent to
          production.
        </p>
        <ul>
          <li>
            Clients have a 4-hour window to cancel the order without any
            penalty.
          </li>
          <li>
            If the client cancels the order after processing, a 5% cancellation
            fee will apply.
          </li>
          <li>
            Cancellation requests made within 24 hours of placing the order will
            incur a 50% charge of the total payment to cover wasted resources
            and time.
          </li>
        </ul>
        <p>
          For further assistance, please reach out to our{" "}
          <Link href="/contact-us">customer support team</Link>.
        </p>
      </>
    ),
  },
];

export default function ShippingPolicyPage() {
  return (
    <PolicyPage
      breadcrumb="Shipping & Return Policy"
      title="Shipping & Return Policy"
      intro={
        <>
          We ensure all your orders are processed on time. Please review the
          details of our shipping and return policy below.
        </>
      }
      sections={SECTIONS}
    />
  );
}
