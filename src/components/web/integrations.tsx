"use client";

import React from "react";
import { Button } from "../ui/button";
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  MessageCircle,
  ShoppingCart,
  Mail,
} from "lucide-react";
import Image from "next/image";
import facebookIcon from "@/assets/facebook.svg";
import instagramIcon from "@/assets/instagram.svg";
import twitterIcon from "@/assets/twitter.svg";
import linkedinIcon from "@/assets/linkedin.svg";
import pinterestIcon from "@/assets/pinterest.svg";
import { Marquee } from "../ui/marquee";

interface IntegrationItem {
  id: number;
  icon?: string;
  iconComponent?: React.ReactNode;
  title: string;
  description: string;
}

const DATA: IntegrationItem[] = [
  {
    id: 1,
    icon: facebookIcon,
    iconComponent: <Facebook className="h-5 w-5" />,
    title: "Facebook",
    description:
      "Schedule and publish posts to your Facebook pages and groups automatically.",
  },
  {
    id: 2,
    icon: instagramIcon,
    iconComponent: <Instagram className="h-5 w-5" />,
    title: "Instagram",
    description:
      "Share photos and stories to Instagram with automatic scheduling.",
  },
  {
    id: 3,
    icon: twitterIcon,
    iconComponent: <Twitter className="h-5 w-5" />,
    title: "Twitter / X",
    description:
      "Tweet and manage your X (formerly Twitter) presence effortlessly.",
  },
  {
    id: 4,
    icon: linkedinIcon,
    iconComponent: <Linkedin className="h-5 w-5" />,
    title: "LinkedIn",
    description: "Post professional content and engage with your network.",
  },
  {
    id: 5,
    icon: pinterestIcon,
    iconComponent: <MessageCircle className="h-5 w-5" />,
    title: "Pinterest",
    description: "Pin images and ideas to your Pinterest boards automatically.",
  },
  {
    id: 6,
    iconComponent: <Youtube className="h-5 w-5" />,
    title: "YouTube",
    description:
      "Schedule video uploads and manage your YouTube channel content.",
  },
  {
    id: 7,
    iconComponent: <ShoppingCart className="h-5 w-5" />,
    title: "Shopify",
    description:
      "Sync your Shopify store and create product posts automatically.",
  },
  {
    id: 8,
    iconComponent: <Mail className="h-5 w-5" />,
    title: "Email Marketing",
    description: "Integrate with email platforms for comprehensive campaigns.",
  },
];

interface IntegrationCardProps {
  icon?: string;
  iconComponent?: React.ReactNode;
  title: string;
  description: string;
}

const IntegrationCard = ({
  icon,
  iconComponent,
  title,
  description,
}: IntegrationCardProps) => {
  return (
    <article
      className="flex min-h-[140px] w-64 flex-col items-start rounded-xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-primary/50 mx-2 group"
      aria-label={`${title} integration`}
    >
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-muted group-hover:bg-primary/10 transition-colors">
        {icon ? (
          <Image
            src={icon}
            alt={`${title} icon`}
            width={32}
            height={32}
            className="h-6 w-6 object-contain"
          />
        ) : (
          <div className="text-muted-foreground group-hover:text-primary transition-colors">
            {iconComponent}
          </div>
        )}
      </div>
      <h3 className="mb-1 text-base font-semibold text-foreground">{title}</h3>
      <p className="text-xs leading-snug text-muted-foreground">
        {description}
      </p>
    </article>
  );
};

const Integrations = () => {
  const firstRow = DATA.slice(0, Math.ceil(DATA.length / 2));
  const secondRow = DATA.slice(Math.ceil(DATA.length / 2));

  return (
    <section id="integrations" className="py-16 px-4 bg-background">
      <div className="container mx-auto">
        <div className="mb-12 text-center md:text-left">
          <h2 className="mb-4 text-3xl md:text-4xl font-bold text-foreground">
            Available Integrations
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            Connect with your favorite platforms and streamline your workflow
            with seamless integrations.
          </p>
        </div>

        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-lg">
          <Marquee pauseOnHover className="[--duration:22s]">
            {firstRow.map((item) => (
              <IntegrationCard key={item.id} {...item} />
            ))}
          </Marquee>

          <Marquee reverse pauseOnHover className="[--duration:22s]">
            {secondRow.map((item) => (
              <IntegrationCard key={item.id} {...item} />
            ))}
          </Marquee>

          {/* Gradient fade overlays */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background via-background/50 to-transparent z-10"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background via-background/50 to-transparent z-10"></div>
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" className="mx-auto">
            View All Integrations
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Integrations;
