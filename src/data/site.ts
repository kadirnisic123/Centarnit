import type { NavLink, ContactDetail } from "@/types";

export const siteConfig = {
  name: "Centar NIT",
  shortName: "NIT",
  tagline: "Biznis Inkubator",
  description:
    "Centar NIT je tehnološki hub, biznis inkubator i obrazovni centar iz Novog Pazara koji razvija IT ekosistem, podržava startapove i osnažuje mlade kroz znanje, mentorstvo i inovacije.",
  url: "https://centarnit.rs",
  locale: "sr-RS",
  email: "office@centarnit.com",
  phonePrimary: "+381600390702",
  phoneSecondary: "+381603907000",
  addresses: [
    "Ulica Stevana Nemanje 2, Novi Pazar",
    "Osmana Dervišnurovića 33, Novi Pazar",
  ],
  founded: "2020",
} as const;

export const navLinks: NavLink[] = [
  { label: "Početna", href: "/" },
  { label: "O nama", href: "/about" },
  { label: "Programi", href: "/programs" },
  { label: "Inkubator", href: "/incubator" },
  { label: "Vesti", href: "/news" },
  { label: "Kontakt", href: "/contact" },
];

export const contactDetails: ContactDetail[] = [
  {
    label: "Email adresa",
    value: "office@centarnit.com",
    href: "mailto:office@centarnit.com",
    icon: "mail",
  },
  {
    label: "Telefon",
    value: "+381 60 0390 702",
    href: "tel:+381600390702",
    icon: "phone",
  },
  {
    label: "Telefon",
    value: "+381 60 3907 000",
    href: "tel:+381603907000",
    icon: "phone",
  },
  {
    label: "Glavni centar",
    value: "Ulica Stevana Nemanje 2, Novi Pazar",
    icon: "pin",
  },
  {
    label: "Drugi centar",
    value: "Osmana Dervišnurovića 33, Novi Pazar",
    icon: "pin",
  },
];
