"use client";

import AutoScroll from "embla-carousel-auto-scroll";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { BorderBeam } from "../ui/border-beam";

interface Company {
  id: string;
  name: string;
}

interface TrustedByCompaniesProps {
  companies?: Company[];
}

const TrustedByCompanies = ({
  companies = [
    { id: "company-1", name: "TechCorp" },
    { id: "company-2", name: "DigitalFlow" },
    { id: "company-3", name: "BrandBoost" },
    { id: "company-4", name: "SocialHub" },
    { id: "company-5", name: "MediaWorks" },
    { id: "company-6", name: "CreativeMinds" },
    { id: "company-7", name: "GrowthPro" },
    { id: "company-8", name: "EngageNow" },
  ],
}: TrustedByCompaniesProps) => {
  return (
    <section className="py-20 overflow-hidden relative">
      <div className="text-center mb-14">
        <p className="text-xs md:text-sm tracking-[0.25em] text-muted-foreground uppercase">
          Trusted by world-class brands
        </p>
      </div>

      <div className="relative mx-auto lg:container overflow-hidden">
        {/* Add BorderBeam around Carousel */}
        <div className="relative w-full">
          <Carousel
            opts={{ loop: true }}
            plugins={[AutoScroll({ playOnInit: true, speed: 2 })]}
            className="w-full relative z-10"
          >
            <CarouselContent className="ml-0 flex items-center">
              {companies.map((company) => (
                <CarouselItem
                  key={company.id}
                  className="basis-1/3 sm:basis-1/4 md:basis-1/5 lg:basis-1/6 flex justify-center"
                >
                  <div
                    className="relative group mx-8 flex items-center justify-center
                    py-4 px-6 rounded-xl 
                    backdrop-blur-md bg-white/5 border border-white/10
                    shadow-[0_8px_25px_-8px_rgba(255,255,255,0.15)]
                    hover:shadow-[0_12px_32px_-6px_rgba(255,255,255,0.25)]
                    transition-all duration-300 cursor-pointer
                    hover:-translate-y-1"
                  >
                    {/* Shine effect */}
                    <div className="company-shine opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>

                    <span className="relative z-10 text-lg font-semibold tracking-wide text-muted-foreground/70 group-hover:text-muted-foreground transition-colors">
                      {company.name}
                    </span>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          {/* BorderBeam */}
          <BorderBeam
            duration={12}
            size={120}
            className="absolute inset-0 pointer-events-none rounded-2xl"
          />
        </div>

        {/* Left gradient fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background via-background/70 to-transparent"></div>

        {/* Right gradient fade */}
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background via-background/70 to-transparent"></div>
      </div>
    </section>
  );
};

export default TrustedByCompanies;
