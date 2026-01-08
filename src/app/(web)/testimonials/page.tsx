"use client";

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import AutoScroll from "embla-carousel-auto-scroll";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { useEffect, useState, useMemo } from "react";

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  category: "marketing" | "ecommerce" | "agency" | "enterprise";
}

const testimonialsData: Testimonial[] = [
  {
    id: 1,
    quote:
      "Trounce has completely transformed how we manage our social media presence. The AI-powered content generation saves us hours every week, and the scheduling features are incredibly intuitive.",
    name: "Sarah Johnson",
    role: "Marketing Director",
    company: "TechStart Inc.",
    avatar:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-1.webp",
    rating: 5,
    category: "marketing",
  },
  {
    id: 2,
    quote:
      "As an agency managing multiple clients, Trounce's workspace features are a game-changer. We can easily switch between client accounts and maintain separate calendars. The collaboration tools are top-notch.",
    name: "Michael Chen",
    role: "Founder",
    company: "Digital Growth Agency",
    avatar:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-2.webp",
    rating: 5,
    category: "agency",
  },
  {
    id: 3,
    quote:
      "The Shopify integration is fantastic! We can automatically create product posts from our inventory, and the AI-generated captions are always on-brand. Our engagement has increased by 40% since switching to Trounce.",
    name: "Emily Rodriguez",
    role: "E-commerce Manager",
    company: "Fashion Forward",
    avatar:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-3.webp",
    rating: 5,
    category: "ecommerce",
  },
  {
    id: 4,
    quote:
      "We needed an enterprise solution that could scale with our team. Trounce's role-based permissions and team collaboration features make it perfect for our organization. The analytics dashboard provides insights we never had before.",
    name: "David Thompson",
    role: "VP of Marketing",
    company: "Global Corp",
    avatar:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-4.webp",
    rating: 5,
    category: "enterprise",
  },
  {
    id: 5,
    quote:
      "The AI caption generator is incredible. It understands our brand voice and creates engaging content that resonates with our audience. We've cut our content creation time in half.",
    name: "Jessica Martinez",
    role: "Content Strategist",
    company: "Creative Minds",
    avatar:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-1.webp",
    rating: 5,
    category: "marketing",
  },
  {
    id: 6,
    quote:
      "Managing social media for 20+ clients used to be overwhelming. With Trounce, we can handle everything from one dashboard. The client approval workflow is exactly what we needed.",
    name: "Robert Kim",
    role: "Social Media Manager",
    company: "Agency Pro",
    avatar:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-2.webp",
    rating: 5,
    category: "agency",
  },
  {
    id: 7,
    quote:
      "The scheduling calendar is intuitive and the bulk upload feature is a lifesaver. We can plan months in advance and make adjustments on the fly. Highly recommend!",
    name: "Amanda White",
    role: "Brand Manager",
    company: "Lifestyle Brands",
    avatar:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-3.webp",
    rating: 5,
    category: "marketing",
  },
  {
    id: 8,
    quote:
      "Trounce's integration with all major platforms means we don't need multiple tools. Everything is in one place, and the support team is incredibly responsive when we have questions.",
    name: "James Wilson",
    role: "CEO",
    company: "StartupHub",
    avatar:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-4.webp",
    rating: 5,
    category: "enterprise",
  },
];

const featuredTestimonial = testimonialsData[0];

const categories = [
  { id: "all", name: "All Testimonials" },
  { id: "marketing", name: "Marketing" },
  { id: "agency", name: "Agencies" },
  { id: "ecommerce", name: "E-commerce" },
  { id: "enterprise", name: "Enterprise" },
];

const TestimonialsPage = () => {
  const [mounted, setMounted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredTestimonials =
    selectedCategory === "all"
      ? testimonialsData
      : testimonialsData.filter((t) => t.category === selectedCategory);

  // Memoize floating particles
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
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-muted/50 overflow-hidden">
        {/* Floating particles */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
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

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-6">What Our Customers Say</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Don't just take our word for it. See how Trounce is helping teams
              and businesses streamline their social media management.
            </p>
          </div>

          {/* Featured Testimonial */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            <div className="relative h-72 w-full lg:h-auto lg:min-h-[300px] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop&q=80"
                alt="Featured testimonial visual"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </div>
            <Card className="lg:col-span-2 flex items-center justify-center p-8">
              <blockquote className="flex flex-col gap-4">
                <div className="flex gap-1 mb-2">
                  {Array.from({ length: featuredTestimonial.rating }).map(
                    (_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-primary text-primary"
                      />
                    )
                  )}
                </div>
                <q className="text-xl font-medium lg:text-2xl text-foreground">
                  {featuredTestimonial.quote}
                </q>
                <footer className="flex items-center gap-4 mt-4">
                  <Avatar className="size-12 ring-2 ring-primary">
                    <AvatarImage
                      src={featuredTestimonial.avatar}
                      alt={featuredTestimonial.name}
                    />
                    <AvatarFallback>
                      {featuredTestimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <cite className="not-italic font-semibold block">
                      {featuredTestimonial.name}
                    </cite>
                    <p className="text-muted-foreground text-sm">
                      {featuredTestimonial.role}, {featuredTestimonial.company}
                    </p>
                  </div>
                </footer>
              </blockquote>
            </Card>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 px-4 border-b border-border">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={
                  selectedCategory === category.id ? "default" : "outline"
                }
                onClick={() => setSelectedCategory(category.id)}
                className="rounded-full"
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTestimonials.map((testimonial) => (
              <Card
                key={testimonial.id}
                className="p-6 relative overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group border border-border/50 hover:border-primary/50"
              >
                {/* Shine effect */}
                <div
                  className="absolute inset-0 bg-gradient-to-r from-foreground/5 via-foreground/20 to-foreground/5 opacity-0 group-hover:opacity-60 transition-opacity duration-700 rounded-lg animate-shine pointer-events-none"
                  aria-hidden="true"
                />

                <CardContent className="flex flex-col gap-4 relative z-10">
                  <div className="flex gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-primary text-primary"
                      />
                    ))}
                  </div>
                  <blockquote>
                    <q className="text-base font-medium text-foreground/90">
                      {testimonial.quote}
                    </q>
                  </blockquote>
                </CardContent>
                <CardFooter className="flex items-center gap-4 relative z-10 pt-4">
                  <Avatar className="size-10 ring-2 ring-primary">
                    <AvatarImage
                      src={testimonial.avatar}
                      alt={testimonial.name}
                    />
                    <AvatarFallback>
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-muted-foreground text-xs">
                      {testimonial.role}
                    </p>
                    <p className="text-muted-foreground text-xs">
                      {testimonial.company}
                    </p>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2 text-primary">
                10,000+
              </div>
              <p className="text-muted-foreground">Happy Customers</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2 text-primary">4.9/5</div>
              <p className="text-muted-foreground">Average Rating</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2 text-primary">50M+</div>
              <p className="text-muted-foreground">Posts Scheduled</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2 text-primary">99.9%</div>
              <p className="text-muted-foreground">Uptime</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-4">
            Join thousands of happy users
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Start your free trial today and see why teams love Trounce.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/signup">Start Free Trial</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/pricing">View Pricing</Link>
            </Button>
          </div>
        </div>
      </section>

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
    </div>
  );
};

export default TestimonialsPage;
