import Image from "next/image";
import React from "react";
import { Button } from "../ui/button";
import placeholder from "@/assets/placeholder.svg";

const DATA = [
  {
    id: 1,
    icon: placeholder,
    title: "Google Sheets",
    description:
      "Easily sync your data with Google Sheets for seamless automation.",
  },
  {
    id: 2,
    icon: placeholder,
    title: "Slack",
    description:
      "Receive updates and notifications directly in your Slack channels.",
  },
  {
    id: 3,
    icon: placeholder,
    title: "Sketch",
    description:
      "Import your designs from Sketch and streamline your design process",
  },
  {
    id: 4,
    icon: placeholder,
    title: "Gatsby",
    description: "Build blazing-fast websites with Gatsby integration.",
  },
  {
    id: 5,
    icon: placeholder,
    title: "Shopify",
    description:
      "Sync your Shopify store data and streamline order management.",
  },
  {
    id: 6,
    icon: placeholder,
    title: "Github",
    description:
      "Automate your workflows and track changes with Github integration.",
  },
  {
    id: 7,
    icon: placeholder,
    title: "Figma",
    description: "Sync your Figma designs and streamline your design process.",
  },
  {
    id: 8,
    icon: placeholder,
    title: "Dropbox",
    description: "Sync your Dropbox files and streamline your file management.",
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
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <h1 className="mb-8 text-left text-3xl font-semibold">{title}</h1>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.map(({ id, icon, title, description }) => (
            <div
              key={id}
              className="flex min-h-[140px] flex-col items-start rounded-xl border bg-background p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-muted">
                <Image
                  src={icon}
                  alt={title}
                  width={32}
                  height={32}
                  className="h-8 w-8 object-contain"
                />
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
