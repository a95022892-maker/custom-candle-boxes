"use client";

import type { SubmitEvent } from "react";
import Field from "@/components/forms/Field";
import { buttonClass } from "@/components/ui/ButtonStyles";
import { classNames } from "@/lib/class-names";
import { buildMailto } from "@/lib/mailto";
import styles from "@/app/allCss/template/form.module.css";

/** Turns the submitted contact form into a pre-filled email. */
function buildContactMailto(form: FormData) {
  const text = (field: string) => String(form.get(field) ?? "").trim();

  return buildMailto("Message From the Contact Page — Custom Candle Boxes", [
    `Name: ${text("name")}`,
    `Email: ${text("email")}`,
    `Phone: ${text("phone")}`,
    "",
    `Message: ${text("message")}`,
  ]);
}

export default function ContactForm() {
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    window.location.href = buildContactMailto(
      new FormData(event.currentTarget),
    );
  }

  return (
    <form
      className={classNames(styles.form, styles.page)}
      onSubmit={handleSubmit}
      aria-label="Contact us"
    >
      <div className={styles.header}>
        <h2>Send Us a Message</h2>
      </div>

      <Field label="Name *">
        <input name="name" type="text" autoComplete="name" required placeholder="Name" />
      </Field>
      <div className={styles.contactRow}>
        <Field label="Email *">
          <input name="email" type="email" autoComplete="email" required placeholder="Email" />
        </Field>
        <Field label="Phone *">
          <input name="phone" type="tel" autoComplete="tel" required placeholder="Phone" />
        </Field>
      </div>
      <Field label="Message">
        <textarea name="message" rows={6} placeholder="Message" />
      </Field>

      <div className={styles.actions}>
        <button
          type="submit"
          className={buttonClass({ size: "large", fullWidth: true })}
        >
          Submit
        </button>
      </div>
    </form>
  );
}
