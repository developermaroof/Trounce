"use client";

import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import AutoScroll from "embla-carousel-auto-scroll";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { useEffect, useState, useMemo } from "react";
import Image from "next/image";

const testimonialsData = [
  {
    quote:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque eveniet suscipit corporis sequi alias fugiat iusto perspiciatis.",
    name: "John Doe",
    role: "CEO, Company Name",
    avatar:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-1.webp",
  },
  {
    quote:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsa, eveniet inventore! Omnis incidunt vel iste.",
    name: "Jane Smith",
    role: "Marketing Lead",
    avatar:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-2.webp",
  },
  {
    quote:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
    name: "Alice Brown",
    role: "Product Manager",
    avatar:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-3.webp",
  },
  {
    quote:
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.",
    name: "Bob Johnson",
    role: "CTO",
    avatar:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-4.webp",
  },
];

const TestimonialsWithTopImage = () => {
  const [mounted, setMounted] = useState(false);

  // Memoize floating particles to prevent recalculation on every render
  const particles = useMemo(
    () =>
      Array.from({ length: 20 }).map((_, idx) => ({
        id: idx,
        width: Math.random() * 6 + 4,
        height: Math.random() * 6 + 4,
        top: Math.random() * 100,
        left: Math.random() * 100,
        duration: Math.random() * 6 + 4,
        delay: Math.random() * 5,
      })),
    []
  );

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <section className="relative py-20 px-4 bg-background/95 overflow-hidden">
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute bg-foreground/10 rounded-full animate-float"
            style={{
              width: `${particle.width}px`,
              height: `${particle.height}px`,
              top: `${particle.top}%`,
              left: `${particle.left}%`,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto relative z-10 max-w-6xl">
        {/* Top Image/Logo section */}
        <article className="grid grid-cols-1 items-stretch gap-x-0 gap-y-4 lg:grid-cols-3 lg:gap-4 mb-12">
          <div className="relative h-72 w-full lg:h-auto lg:min-h-[300px] rounded-md overflow-hidden">
            <Image
              src="https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg"
              alt="Featured testimonial visual"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
          </div>
          <Card className="col-span-2 flex items-center justify-center p-6">
            <blockquote className="flex flex-col gap-4">
              <q className="text-xl font-medium lg:text-3xl text-foreground">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque
                eveniet suscipit corporis sequi alias fugiat iusto perspiciatis.
              </q>
              <footer className="flex flex-col items-start">
                <cite className="not-italic font-semibold">John Doe</cite>
                <p className="text-muted-foreground text-sm">
                  CEO, Company Name
                </p>
              </footer>
            </blockquote>
          </Card>
        </article>

        {/* Testimonial Carousel */}
        <div
          className="w-full"
          role="region"
          aria-label="Customer testimonials"
        >
          <Carousel
            opts={{ loop: true }}
            plugins={[AutoScroll({ playOnInit: true, speed: 2 })]}
            className="w-full overflow-visible"
          >
            <CarouselContent className="flex gap-8">
              {testimonialsData.map((t, idx) => (
                <CarouselItem
                  key={idx}
                  className="flex justify-center w-full sm:w-80"
                >
                  <Card className="p-6 relative overflow-hidden shadow-lg hover:shadow-2xl rounded-2xl transition-all duration-300 group border border-border/50 hover:border-primary/50">
                    {/* Shine effect */}
                    <div
                      className="absolute inset-0 bg-gradient-to-r from-foreground/5 via-foreground/20 to-foreground/5 opacity-0 group-hover:opacity-60 transition-opacity duration-700 rounded-2xl animate-shine pointer-events-none"
                      aria-hidden="true"
                    />

                    <CardContent className="flex flex-col gap-4 text-center relative z-10">
                      <blockquote>
                        <q className="text-lg lg:text-xl font-medium text-foreground/90">
                          {t.quote}
                        </q>
                      </blockquote>
                    </CardContent>
                    <CardFooter className="flex items-center gap-4 justify-center relative z-10">
                      <Avatar className="size-12 ring-2 ring-primary">
                        <AvatarImage
                          src={t.avatar}
                          alt={`${t.name}'s avatar`}
                        />
                      </Avatar>
                      <div className="text-left">
                        <p className="font-semibold text-foreground">
                          {t.name}
                        </p>
                        <p className="text-muted-foreground text-sm">
                          {t.role}
                        </p>
                      </div>
                    </CardFooter>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>

      <style jsx>{`
        @keyframes shine {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }

        .animate-shine {
          animation: shine 2s linear infinite;
        }

        @keyframes float {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-20px) translateX(10px);
            opacity: 0.9;
          }
          100% {
            transform: translateY(0) translateX(0);
            opacity: 0.6;
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default TestimonialsWithTopImage;
