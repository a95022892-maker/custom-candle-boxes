"use client";

import { type ReactNode, type SubmitEvent, useEffect } from "react";
import { useQuote } from "@/components/forms/QuoteProvider";
import { buttonClass } from "@/components/ui/ButtonStyles";
import RobotAssistant from "@/components/ui/robot-assistant/RobotAssistant";
import { MATERIALS } from "@/data/customization";
import { PRODUCT_LINKS } from "@/data/navigation";
import { classNames } from "@/lib/class-names";
import {
  QUOTE_ROBOT_MESSAGE,
  buildQuoteMailto,
  quoteMessage,
} from "@/lib/quote";
import styles from "@/app/allCss/template/form.module.css";

const UNITS = ["inches", "cm", "mm"];
const PRINTING_METHODS = [
  "Offset Printing",
  "Digital Printing",
  "CMYK Full Colour",
  "Pantone (PMS)",
];

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      {children}
    </label>
  );
}

interface SelectProps {
  name: string;
  placeholder: string;
  options: string[];
  defaultValue?: string;
}

function Select({ name, placeholder, options, defaultValue }: SelectProps) {
  return (
    <select name={name} defaultValue={defaultValue}>
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  );
}

interface QuoteFormProps {
  /** The "page" version also asks which product the visitor wants. */
  variant?: "home" | "product" | "page";
  /** Product to mention in the message until the visitor picks another. */
  defaultSubject?: string;
}

export default function QuoteForm({
  variant = "home",
  defaultSubject = "",
}: QuoteFormProps) {
  const { subject: requestedSubject, setSubject } = useQuote();
  const subject = requestedSubject || defaultSubject;
  const onQuotePage = variant === "page";
  // The quote page selects a known product instead of naming it in the message.
  const selectedProduct =
    onQuotePage && PRODUCT_LINKS.includes(subject) ? subject : "";

  // Replaces a product the visitor asked about on an earlier page.
  useEffect(() => {
    if (defaultSubject) setSubject(defaultSubject);
  }, [defaultSubject, setSubject]);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    window.location.href = buildQuoteMailto(new FormData(event.currentTarget));
  }

  return (
    <form
      className={classNames(
        styles.form,
        variant === "product" && styles.product,
        onQuotePage && styles.page,
      )}
      data-quote-form
      onSubmit={handleSubmit}
      aria-label="Get a custom packaging quote"
    >
      <div className={styles.header}>
        <h2>
          {onQuotePage
            ? "Tell Us About Your Boxes"
            : "Get a Custom Packaging Quote"}
        </h2>
        <p>
          {onQuotePage
            ? "Only your name and email are required. Leave anything you're not sure about blank."
            : "Takes about 1 minute. Share the basics and we'll send a free custom quote within 24 hours. No payment required."}
        </p>
      </div>

      {onQuotePage && (
        <div className={styles.productRow}>
          <Field label="Select a Product">
            <Select
              key={selectedProduct}
              name="product"
              placeholder="Select / Not sure"
              options={PRODUCT_LINKS}
              defaultValue={selectedProduct}
            />
          </Field>
          <Field label="Or Write Your Own">
            <input
              name="customProduct"
              type="text"
              placeholder="e.g. Candle Gift Set Box"
            />
          </Field>
        </div>
      )}

      <div className={styles.sizeRow}>
        <Field label="Length">
          <input name="length" type="number" min="0" step="any" placeholder="Length (in)" />
        </Field>
        <Field label="Width">
          <input name="width" type="number" min="0" step="any" placeholder="Width (in)" />
        </Field>
        <Field label="Height">
          <input name="height" type="number" min="0" step="any" placeholder="Height (in)" />
        </Field>
        <Field label="Unit">
          <Select name="unit" placeholder="Unit" options={UNITS} />
        </Field>
        <Field label="Quantity">
          <input name="quantity" type="number" min="1" placeholder="Quantity" />
        </Field>
      </div>

      <div className={styles.specRow}>
        <Field label="Material">
          <Select
            name="material"
            placeholder="Select / Not sure"
            options={MATERIALS.map((material) => material.name)}
          />
        </Field>
        <Field label="Printing">
          <Select
            name="printing"
            placeholder="Select / Not sure"
            options={PRINTING_METHODS}
          />
        </Field>
        <Field label="Upload Artwork">
          <input name="artwork" type="file" />
        </Field>
      </div>

      <h3 className={styles.contactTitle}>Contact Information</h3>
      <div className={styles.contactRow}>
        <Field label="Name *">
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Name"
          />
        </Field>
        <Field label="Email *">
          <input name="email" type="email" autoComplete="email" required placeholder="Email" />
        </Field>
        <Field label="Phone">
          <input name="phone" type="tel" autoComplete="tel" placeholder="Phone" />
        </Field>
        <Field label="Brand Name / Website">
          <input name="brand" type="text" placeholder="Brand Name / Website" />
        </Field>
      </div>

      <Field label="Message">
        {/* The key resets the field when the visitor picks another product. */}
        <textarea
          key={subject}
          name="message"
          rows={4}
          placeholder="Message"
          defaultValue={
            subject && !selectedProduct ? quoteMessage(subject) : ""
          }
        />
      </Field>

      <div className={styles.actions}>
        <RobotAssistant message={QUOTE_ROBOT_MESSAGE}>
          <button
            type="submit"
            className={buttonClass({ size: "large", fullWidth: true })}
          >
            Get My Free Quote
          </button>
        </RobotAssistant>
      </div>
      <p className={styles.note}>
        No payment required. Your information is only used to prepare your
        quote.
      </p>
    </form>
  );
}
