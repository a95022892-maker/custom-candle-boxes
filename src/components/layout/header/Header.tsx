"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import MegaMenu, { type MegaMenuId } from "@/components/layout/header/MegaMenu";
import MobileMenu from "@/components/layout/header/MobileMenu";
import SearchDialog from "@/components/layout/header/SearchDialog";
import { buttonClass } from "@/components/ui/ButtonStyles";
import IconButton from "@/components/ui/IconButton";
import { MenuIcon, SearchIcon } from "@/components/ui/Icons";
import MagneticLink from "@/components/ui/MagneticLink";
import RobotAssistant from "@/components/ui/robot-assistant/RobotAssistant";
import { PAGE_LINKS } from "@/data/navigation";
import { SITE } from "@/data/site";
import { classNames } from "@/lib/class-names";
import {
  QUOTE_ROBOT_MESSAGE,
  QUOTE_SECTION_HREF,
  scrollToQuoteForm,
} from "@/lib/quote";
import { useScrolledPast } from "@/lib/use-scrolled-past";
import styles from "@/app/allCss/template/header.module.css";

const MOBILE_MENU_ID = "mobile-menu";

export default function Header() {
  const scrolled = useScrolledPast(10);
  const [openMenu, setOpenMenu] = useState<MegaMenuId | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className={classNames(styles.header, scrolled && styles.scrolled)}>
      <div className={classNames("container", styles.bar)}>
        <Link href="/#top" className={styles.logo}>
          <Image
            src="/images/home/candle.logo/logo.png"
            alt={`${SITE.name} home`}
            width={760}
            height={237}
            sizes="174px"
            loading="eager"
          />
        </Link>

        <nav className={styles.nav} aria-label="Main">
          <MegaMenu
            id="products"
            label="Products"
            openMenu={openMenu}
            onChange={setOpenMenu}
          />
          <MegaMenu
            id="states"
            label="Candle Boxes by State"
            openMenu={openMenu}
            onChange={setOpenMenu}
          />
          {PAGE_LINKS.map((link) => (
            <Link key={link.label} href={link.href} className={styles.navLink}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.cta}>
          <RobotAssistant
            size="small"
            placement="below"
            message={QUOTE_ROBOT_MESSAGE}
          >
            <MagneticLink
              href={QUOTE_SECTION_HREF}
              className={buttonClass({ size: "compact" })}
              onClick={scrollToQuoteForm}
            >
              Get A Quote
            </MagneticLink>
          </RobotAssistant>
        </div>
        <div className={styles.search}>
          <IconButton
            aria-label="Search products"
            onClick={() => setSearchOpen(true)}
          >
            <SearchIcon />
          </IconButton>
        </div>
        <div className={styles.menuToggle}>
          <IconButton
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls={MOBILE_MENU_ID}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <MenuIcon />
          </IconButton>
        </div>
      </div>

      <MobileMenu
        id={MOBILE_MENU_ID}
        open={mobileMenuOpen}
        onNavigate={() => setMobileMenuOpen(false)}
      />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
