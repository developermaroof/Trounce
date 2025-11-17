import Link from "next/link";
import React from "react";
import placeholder from "@/assets/placeholder.svg";
// import Image from "next/image";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

// import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

interface FooterProps {
  logo?: {
    url: string;
    src: string;
    alt: string;
    title: string;
  };
  sections?: Array<{
    title: string;
    links: Array<{ name: string; href: string }>;
  }>;
  description?: string;
  socialLinks?: Array<{
    icon: React.ReactElement;
    href: string;
    label: string;
  }>;
  copyright?: string;
  legalLinks?: Array<{
    name: string;
    href: string;
  }>;
}

const defaultSections = [
  {
    title: "Product",
    links: [
      { name: "Features", href: "/" },
      { name: "Pricing", href: "/pricing" },
      { name: "Scheduling", href: "/scheduling" },
      { name: "AI Copywriting", href: "/copywriting" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { name: "Ecommerce", href: "/ecommerce" },
      { name: "Professionals", href: "/professionals" },
      { name: "Automation", href: "/automation" },
      { name: "API", href: "/api" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Help Center", href: "/help-center" },
      { name: "Contact", href: "/contact" },
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
    ],
  },
];

const defaultSocialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

const defaultLegalLinks = [
  { name: "Terms and Conditions", href: "/terms" },
  { name: "Privacy Policy", href: "/privacy" },
  { name: "User Data Deletion", href: "/user-data-deletion" },
];

const Footer = ({
  logo = {
    url: "/",
    src: placeholder,
    alt: "Trounce Logo",
    title: "Trounce",
  },
  sections = defaultSections,
  description = "AI-powered social media management platform. Schedule posts, generate content, and manage all your social channels in one place.",

  copyright = "© 2025 Trounce. All rights reserved.",
  legalLinks = defaultLegalLinks,
}: FooterProps) => {
  return (
    <section className="py-32">
      <div className="lg:container mx-auto px-4">
        <div className="flex w-full flex-col justify-between gap-10 lg:flex-row lg:items-start lg:text-left">
          <div className="flex w-full flex-col justify-between gap-6 lg:items-start">
            {/* Logo */}
            <div className="flex items-center gap-2 lg:justify-start">
              <Link href={logo.url}>
                {/* <Image
                  src={logo.src}
                  alt={logo.alt}
                  title={logo.title}
                  className="h-8"
                /> */}
              </Link>
              <h2 className="text-xl font-semibold">{logo.title}</h2>
            </div>
            <p className="text-muted-foreground max-w-[70%] text-sm">
              {description}
            </p>
            <ul className="text-muted-foreground flex items-center space-x-6">
              {defaultSocialLinks.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <li key={idx} className="hover:text-primary font-medium">
                    <Link href={social.href} aria-label={social.label}>
                      <Icon className="h-5 w-5" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="grid w-full gap-6 md:grid-cols-3 lg:gap-20">
            {sections.map((section, sectionIdx) => (
              <div key={sectionIdx}>
                <h3 className="mb-4 font-bold">{section.title}</h3>
                <ul className="text-muted-foreground space-y-3 text-sm">
                  {section.links.map((link, linkIdx) => (
                    <li
                      key={linkIdx}
                      className="hover:text-primary font-medium"
                    >
                      <Link href={link.href}>{link.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="text-muted-foreground mt-8 flex flex-col justify-between gap-4 border-t py-8 text-xs font-medium md:flex-row md:items-center md:text-left">
          <p className="order-2 lg:order-1">{copyright}</p>
          <ul className="order-1 flex flex-col gap-2 md:order-2 md:flex-row">
            {legalLinks.map((link, idx) => (
              <li key={idx} className="hover:text-primary">
                <Link href={link.href}> {link.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Footer;
