import { FAQS } from "@/data/faqs";

export const QUOTE_NEXT_STEPS = [
  {
    title: "We review your details",
    description: "You get a free custom quote within 24 hours.",
  },
  {
    title: "You check a free mockup",
    description: "We help with the design and send a 3D mockup to approve.",
  },
  {
    title: "We print and ship",
    description: "Production starts only after you approve. Shipping is free.",
  },
];

/** Questions from the main list that matter most before asking for a quote. */
const QUOTE_QUESTIONS = [
  "How much do custom candle boxes cost?",
  "What is your minimum order quantity for custom candle boxes?",
  "Can I get a free design mockup before ordering?",
  "How long does it take to receive custom candle boxes?",
  "Can you make custom sizes for my candle jars?",
  "Can I request a sample before placing a full order?",
];

export const QUOTE_FAQS = FAQS.filter(({ question }) =>
  QUOTE_QUESTIONS.includes(question),
);
