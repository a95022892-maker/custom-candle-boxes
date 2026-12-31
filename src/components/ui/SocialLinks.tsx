import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from "@/components/ui/Icons";
import { SOCIAL_LINKS } from "@/data/site";

const SOCIALS = [
  { label: "Facebook", href: SOCIAL_LINKS.facebook, Icon: FacebookIcon },
  { label: "X", href: SOCIAL_LINKS.x, Icon: XIcon },
  { label: "Instagram", href: SOCIAL_LINKS.instagram, Icon: InstagramIcon },
  { label: "LinkedIn", href: SOCIAL_LINKS.linkedin, Icon: LinkedInIcon },
];

export default function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={className}>
      {SOCIALS.map(({ label, href, Icon }) => (
        <a key={label} href={href} aria-label={label}>
          <Icon />
        </a>
      ))}
    </div>
  );
}
