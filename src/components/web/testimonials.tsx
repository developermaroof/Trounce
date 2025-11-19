"use client";

import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import AutoScroll from "embla-carousel-auto-scroll";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { useEffect, useState } from "react";

const testimonialsData = [
  {
    quote:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque eveniet suscipit corporis sequi alias fugiat iusto perspiciatis.",
    name: "John Doe",
    role: "CEO, Company Name",
    avatar: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-1.webp",
  },
  {
    quote:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsa, eveniet inventore! Omnis incidunt vel iste.",
    name: "Jane Smith",
    role: "Marketing Lead",
    avatar: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-2.webp",
  },
  {
    quote:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
    name: "Alice Brown",
    role: "Product Manager",
    avatar: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-3.webp",
  },
  {
    quote:
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.",
    name: "Bob Johnson",
    role: "CTO",
    avatar: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-4.webp",
  },
];

const TestimonialsWithTopImage = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <section className="relative py-20 px-4 bg-background/95 overflow-hidden">
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, idx) => (
          <div
            key={idx}
            className="absolute bg-white/10 rounded-full animate-float"
            style={{
              width: `${Math.random() * 6 + 4}px`,
              height: `${Math.random() * 6 + 4}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 6 + 4}s`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto relative z-10 max-w-6xl">
        {/* Top Image/Logo section */}
        <div className="grid grid-cols-1 items-stretch gap-x-0 gap-y-4 lg:grid-cols-3 lg:gap-4 mb-12">
          <img
            height={100}
            width={100}
            src="https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg"
            alt="placeholder"
            className="h-72 w-full rounded-md object-cover lg:h-auto"
          />
          <Card className="col-span-2 flex items-center justify-center p-6">
            <div className="flex flex-col gap-4">
              <q className="text-xl font-medium lg:text-3xl">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque
                eveniet suscipit corporis sequi alias fugiat iusto perspiciatis.
              </q>
              <div className="flex flex-col items-start">
                <p>John Doe</p>
                <p className="text-muted-foreground">CEO, Company Name</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Testimonial Carousel */}
        {/* <h2 className="text-4xl lg:text-6xl font-extrabold mb-8 text-center text-gradient">
          What Our Clients Say
        </h2> */}
        <Carousel
          opts={{ loop: true }}
          plugins={[AutoScroll({ playOnInit: true, speed: 2 })]}
          className="w-full overflow-visible"
        >
          <CarouselContent className="flex gap-8">
            {testimonialsData.map((t, idx) => (
              <CarouselItem key={idx} className="flex justify-center w-full sm:w-80">
                <Card className="p-6 relative overflow-hidden shadow-lg hover:shadow-2xl rounded-2xl transition-transform duration-500 group">
                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-white/20 to-white/5 opacity-0 group-hover:opacity-60 transition-opacity duration-700 rounded-2xl animate-shine pointer-events-none"></div>

                  <CardContent className="flex flex-col gap-4 text-center">
                    <q className="text-lg lg:text-xl font-medium text-foreground/90">
                      {t.quote}
                    </q>
                  </CardContent>
                  <CardFooter className="flex items-center gap-4 justify-center">
                    <Avatar className="size-12 ring-2 ring-primary">
                      <AvatarImage src={t.avatar} alt={t.name} />
                    </Avatar>
                    <div className="text-left">
                      <p className="font-semibold">{t.name}</p>
                      <p className="text-muted-foreground text-sm">{t.role}</p>
                    </div>
                  </CardFooter>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

      <style jsx>{`
        .text-gradient {
          background: linear-gradient(90deg, #4f46e5, #14b8a6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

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
