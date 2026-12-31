import type { FaqTopic } from "@/types";

/** Questions on the /faq page. The home page list is in `faqs.ts`. */
export const FAQ_TOPICS: FaqTopic[] = [
  {
    id: "order-production",
    title: "Order & Production",
    faqs: [
      {
        question: "How can I place an order for custom candle boxes?",
        answer:
          "You can place your order for custom candle boxes by filling out our quote form with basic information, such as size requirements, quantity, printing sides, and artwork. Once your quote is submitted, our agent will reach out to you with your order quotation to place your order.",
      },
      {
        question: "Can I get a custom sample for my box design?",
        answer:
          "Absolutely. You can order a custom sample for your box design. It is recommended that orders with larger quantities include a sample of their packaging. Once you approve the packaging design for your sample, we will begin production.",
      },
      {
        question: "How do I cancel my order?",
        answer:
          "You can cancel your order within 4 hours after your order confirmation. After 4 hours, the assignment is forwarded to production, and 50% of the order cost becomes non-refundable.",
      },
      {
        question: "Can I make changes to my order?",
        answer:
          "Yes. You can make changes to your order before it’s sent to production. Please know that we will only send your order into production with your approval. If you want changes made during the production process, you must pay for the units produced under the previous design or order details.",
      },
      {
        question: "How do I select the appropriate size for my order?",
        answer:
          "To select the appropriate size for your candle box order, measure your product’s length, width, and height/depth carefully. Once you have these dimensions, you can select the appropriate size for your order or ask one of our experts for help.",
      },
      {
        question: "Do you have a minimum order quantity?",
        answer:
          "No. We do not have any minimum order quantity. You can place an order for as many boxes as you require or as few as one.",
      },
      {
        question: "What is your turnaround time?",
        answer:
          "Our turnaround/production time is 8 to 10 business days. The time frame depends on the nature of the job. To get the exact time frame and an update on your order, you can reach out to our sales agent for real-time progress updates.",
      },
    ],
  },
  {
    id: "design-artwork",
    title: "Design & Artwork",
    faqs: [
      {
        question: "How can I submit my artwork files?",
        answer:
          "You can submit your artwork file with your quotation, or send it to us via our chat support. We accept the following formats: TIFF, Vector, PSD, AI, JPEG, PNG, and EPS.",
      },
      {
        question: "What is a dieline template?",
        answer:
          "A dieline template is basically a flat layout of your box style in a PDF format. It comes with the necessary lines, including bleed, trim, and crease lines. A dieline template helps you accurately place your artwork to make sure it is printed perfectly.",
      },
      {
        question: "Can I get a dieline template?",
        answer:
          "Absolutely. Once you have confirmed your order placement, we will provide you with your custom dieline temple of your box.",
      },
      {
        question: "Do you review the artwork submitted before printing?",
        answer:
          "Yes. We review the artwork before sending it to print. If there are any changes are required, our team of expert designers will notify you before making any changes to the file.",
      },
      {
        question:
          "Do the colors displayed on screen accurately match the final printed box?",
        answer:
          "We print in CMYK (Cyan, Magenta, Yellow, Black) while screens use RGB (Red, Green, Blue), so slight color variations may occur. Monitor settings can also affect how colors appear. That said, we keep your proof as close to the final result as possible so you can review and approve it before production.",
      },
    ],
  },
  {
    id: "box-materials",
    title: "Box Materials & Printing Options",
    faqs: [
      {
        question: "What materials do you offer for custom candle boxes?",
        answer:
          "We offer a wide range of materials options for custom candle packaging boxes. Our material options include the following: cardboard, corrugated cardboard, kraft stock, and rigid stock.",
      },
      {
        question: "Do you use FSC-certified materials?",
        answer:
          "Yes. The materials we receive from our suppliers are FSC-certified, meaning they are fully recyclable and comply with all applicable rules and regulations.",
      },
      {
        question: "Do you offer eco-friendly candle boxes?",
        answer:
          "Yes. We do offer eco-friendly candle boxes. With us, you can choose Kraft stock to be your base material, which can be recycled easily.",
      },
      {
        question: "Which material is best suited for luxury candle boxes?",
        answer:
          "Rigid stock is the best-suited material for luxury candle boxes. It provides a smooth and luxurious feel to your product while providing a sturdy structure to your packaging.",
      },
      {
        question: "What is offset printing?",
        answer:
          "Offset printing is a traditional printing method where the design is transferred from a plate to a rubber sheet and then onto the material. It’s best for large quantities and delivers high-quality, consistent results.",
      },
      {
        question: "What is digital printing?",
        answer:
          "Digital printing prints your design directly onto the material without the need for plates. It’s ideal for smaller runs, faster turnaround times, and cost-effective short orders.",
      },
      {
        question: "What does flute mean in general packaging terms?",
        answer:
          "Flute refers to the wavy layer in corrugated cardboard placed between linerboards. It provides strength, cushioning, and structure to the packaging.",
      },
      {
        question: "Which corrugated material do you use?",
        answer:
          "We use high-quality corrugated materials, typically including E-flute (1/16”) and B-flute (1/8″), depending on your packaging needs, whether it’s for better print quality, durability, or added protection.",
      },
      {
        question: "What is the difference between Kraft board and whiteboard?",
        answer:
          "Kraft board is made from unbleached pulp, giving it a natural brown look and a more eco-friendly feel. It’s durable and commonly used for a rustic or organic appearance. Whiteboard, on the other hand, has a smooth white surface that’s ideal for high-quality, vibrant printing and a more premium finish.",
      },
    ],
  },
  {
    id: "finishing",
    title: "Finishing & Add-on Options",
    faqs: [
      {
        question: "What finishing options do you offer?",
        answer:
          "We offer a vast range of finishing options, including spot UV, embossing, debossing, matte lamination, gloss lamination, soft-touch lamination, aqueous coating, and more.",
      },
      {
        question: "What is Spot UV?",
        answer:
          "Spot UV is a finishing technique where a clear, glossy coating is applied to specific areas of your design to highlight them and create contrast against a matte or uncoated surface.",
      },
      {
        question: "What is the difference between embossing & debossing?",
        answer:
          "Embossing raises certain elements of your design above the surface, while debossing presses them inward. Both add texture and a premium feel to your packaging.",
      },
      {
        question: "Can I add a glossy coating to my boxes?",
        answer:
          "Yes, a glossy coating can be applied to enhance color vibrancy and give your boxes a shiny, polished look.",
      },
      {
        question: "How does matte lamination differ from gloss lamination?",
        answer:
          "Matte lamination offers a smooth, non-reflective finish for a subtle and elegant look, while gloss lamination provides a shiny surface that makes colors appear more vibrant and eye-catching.",
      },
    ],
  },
  {
    id: "pricing",
    title: "Pricing",
    faqs: [
      {
        question: "What factors affect the pricing of my candle boxes?",
        answer:
          "There are many factors that affect the pricing of candle boxes, including materials, sizes, finishes, add-on options, and printing. The pricing is also affected based on the quantity you order.",
      },
      {
        question: "Do you offer discounts on larger orders?",
        answer:
          "Yes. We do offer discounts and wholesale rates upon ordering in bulk quantities.",
      },
      {
        question: "Are there any hidden charges?",
        answer:
          "No. We do not have any hidden charges. Also, we do not charge for the dieplates, shipping, or design support.",
      },
      {
        question: "Which currencies do you accept?",
        answer: "We accept the following currencies: USD, CAD, and GBP.",
      },
    ],
  },
  {
    id: "shipping",
    title: "Shipping",
    faqs: [
      {
        question: "What is your shipping process?",
        answer:
          "Once production is complete, your order is securely packed and shipped through trusted logistics partners. Delivery times may vary based on your location and selected shipping method. For more details, please refer to our shipping policy.",
      },
      {
        question: "What is the shipping time?",
        answer:
          "Our shipping time includes 2 – 3 business days after production. The shipping time also depends on the location and carrier.",
      },
      {
        question: "Do you have a blind shipping policy?",
        answer: "Yes. We do have a blind shipping policy.",
      },
      {
        question: "Can I combine my orders for shipping?",
        answer:
          "Yes. If you have placed multiple orders from us and wish them to be delivered together, we can combine their shipping.",
      },
      {
        question: "Do you ship to countries other than the United States?",
        answer: "Absolutely. We ship our products globally. Rates may vary.",
      },
    ],
  },
];
