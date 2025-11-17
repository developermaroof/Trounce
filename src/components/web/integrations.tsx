import React from "react";
import { Button } from "../ui/button";
import { Facebook, Instagram, Twitter, Linkedin, Youtube, MessageCircle, ShoppingCart, Mail } from "lucide-react";
import Image from "next/image";
import facebookIcon from "@/assets/facebook.svg";
import instagramIcon from "@/assets/instagram.svg";
import twitterIcon from "@/assets/twitter.svg";
import linkedinIcon from "@/assets/linkedin.svg";
import pinterestIcon from "@/assets/pinterest.svg";

const DATA = [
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
    description:
      "Pin images and ideas to your Pinterest boards automatically.",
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
    description: "Sync your Shopify store and create product posts automatically.",
  },
  {
    id: 8,
    iconComponent: <Mail className="h-5 w-5" />,
    title: "Email Marketing",
    description: "Integrate with email platforms for comprehensive campaigns.",
  },
];

interface IntegrationProps {
  title?: string;
  data?: typeof DATA;
  gridCols?: string;
}

const Integration = ({
  title = "Available integrations",
  data = DATA,
}: IntegrationProps) => {
  return (
    <section id="integrations" className="py-16 px-4">
      <div className="container mx-auto">
        <h1 className="mb-8 text-left text-3xl font-semibold">{title}</h1>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.map(({ id, icon, iconComponent, title, description }) => (
            <div
              key={id}
              className="flex min-h-[140px] flex-col items-start rounded-xl border bg-background p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-muted">
                {icon ? (
                  <Image
                    src={icon}
                    alt={title}
                    width={32}
                    height={32}
                    className="h-6 w-6 object-contain"
                  />
                ) : (
                  iconComponent
                )}
              </div>
              <div className="mb-1 text-base font-medium">{title}</div>
              <div className="text-xs leading-snug text-muted-foreground">
                {description}
              </div>
            </div>
          ))}
        </div>
        <Button className="mx-auto block my-8">View All Integrations</Button>
      </div>
    </section>
  );
};

export default Integration;
