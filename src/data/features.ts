import {
  ClockIcon,
  DocumentIcon,
  GlobeIcon,
  LayersIcon,
  LeafIcon,
  PaletteIcon,
  PencilIcon,
  PrinterIcon,
  TruckIcon,
} from "@/components/ui/Icons";
import type { IconFeature, ProcessStep } from "@/types";

export const TRUST_FEATURES: IconFeature[] = [
  { title: "Eco-Friendly & FSC-Certified", Icon: LeafIcon },
  { title: "Wholesale & No MOQ", Icon: LayersIcon },
  { title: "Free Design Assistance", Icon: PaletteIcon },
  { title: "Fast Turnaround", Icon: ClockIcon },
  { title: "Free Shipping Worldwide", Icon: GlobeIcon },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Get a Custom Quote",
    description:
      "Fill in our free quote form with your requirements (box size, quantity, style, and printing option).",
    Icon: DocumentIcon,
  },
  {
    title: "Designing & Consultation",
    description:
      "Get expert guidance and consultation from our packaging specialists at no cost.",
    Icon: PencilIcon,
  },
  {
    title: "Production & Printing",
    description:
      "We will send a 3D mockup for your review and wait for your approval to start production.",
    Icon: PrinterIcon,
  },
  {
    title: "Fast, Smooth Shipping",
    description:
      "Our fast turnaround time ensures your boxes arrive at your doorstep on time, every time.",
    Icon: TruckIcon,
  },
];
