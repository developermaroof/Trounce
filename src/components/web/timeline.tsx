"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

interface TimelineFeature {
  image: string;
  title: string;
  description: string;
}

interface TimelineButtons {
  primary: {
    text: string;
    url: string;
  };
  secondary: {
    text: string;
    url: string;
  };
}

interface TimelineProps {
  heading: string;
  description: string;
  buttons: TimelineButtons;
  features: TimelineFeature[];
}

const Timeline = ({
  heading,
  description,
  buttons,
  features,
}: TimelineProps) => {
  return (
    <section className="py-16 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="grid gap-16 md:grid-cols-2 md:items-start">
          {/* Sticky Header Section */}
          <header className="md:sticky md:top-20 md:z-10 md:h-fit md:max-h-[calc(100vh-5rem)]">
            <h2 className="mt-4 mb-6 text-4xl font-bold text-foreground md:text-5xl">
              {heading}
            </h2>
            <p className="mb-8 font-medium text-muted-foreground md:text-xl">
              {description}
            </p>
            <div className="flex flex-col gap-4 lg:flex-row">
              <Button className="gap-2" size="lg" asChild>
                <Link href={buttons.primary.url}>{buttons.primary.text}</Link>
              </Button>
              <Button variant="outline" size="lg" className="gap-2" asChild>
                <Link href={buttons.secondary.url}>
                  {buttons.secondary.text}
                </Link>
              </Button>
            </div>
          </header>

          {/* Timeline Items */}
          <div className="flex flex-col gap-12 md:gap-20">
            {features.map((feature, index) => (
              <article
                key={`${feature.title}-${index}`}
                className="group relative rounded-xl border border-border bg-card p-2 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-primary/50"
              >
                {/* Timeline Connector Line (hidden on mobile, visible on larger screens) */}
                {index < features.length - 1 && (
                  <div className="absolute -bottom-6 left-1/2 hidden h-12 w-px -translate-x-1/2 bg-border md:block" />
                )}

                <div className="overflow-hidden rounded-lg">
                  <Image
                    width={600}
                    height={400}
                    src={feature.image}
                    alt={feature.title}
                    className="aspect-video w-full rounded-lg border border-border/50 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="mb-2 text-2xl font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
