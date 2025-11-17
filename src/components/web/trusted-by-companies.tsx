"use client";
import AutoScroll from "embla-carousel-auto-scroll";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

interface Company {
  id: string;
  name: string;
}

interface TrustedByCompaniesProps {
  heading?: string;
  companies?: Company[];
  className?: string;
}

const TrustedByCompanies = ({
  companies = [
    {
      id: "company-1",
      name: "TechCorp",
    },
    {
      id: "company-2",
      name: "DigitalFlow",
    },
    {
      id: "company-3",
      name: "BrandBoost",
    },
    {
      id: "company-4",
      name: "SocialHub",
    },
    {
      id: "company-5",
      name: "MediaWorks",
    },
    {
      id: "company-6",
      name: "CreativeMinds",
    },
    {
      id: "company-7",
      name: "GrowthPro",
    },
    {
      id: "company-8",
      name: "EngageNow",
    },
  ],
}: TrustedByCompaniesProps) => {
  return (
    <section className="py-8 overflow-x-hidden">
      <div className="pt-10 md:pt-16 lg:pt-20">
        <p className="text-center text-sm text-muted-foreground mb-8">
          Trusted by leading companies worldwide
        </p>
        <div className="relative mx-auto flex items-center justify-center lg:container overflow-hidden">
          <Carousel
            opts={{ loop: true }}
            plugins={[AutoScroll({ playOnInit: true, speed: 1 })]}
            className="w-full"
          >
            <CarouselContent className="ml-0">
              {companies.map((company) => (
                <CarouselItem
                  key={company.id}
                  className="flex basis-1/3 justify-center pl-0 sm:basis-1/4 md:basis-1/5 lg:basis-1/6"
                >
                  <div className="mx-10 flex shrink-0 items-center justify-center">
                    <div className="text-xl font-bold text-muted-foreground/60 hover:text-muted-foreground transition-colors">
                      {company.name}
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          {/* Left fade overlay */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 md:w-32 lg:w-40 bg-gradient-to-r from-background via-background/80 to-transparent z-10"></div>
          {/* Right fade overlay */}
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 md:w-32 lg:w-40 bg-gradient-to-l from-background via-background/80 to-transparent z-10"></div>
        </div>
      </div>
    </section>
  );
};

export default TrustedByCompanies;
