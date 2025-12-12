"use client";

import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Cta4Props {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonUrl?: string;
  items?: string[];
}

const defaultItems = [
  "Easy Integration",
  "24/7 Support",
  "Customizable Design",
  "Scalable Performance",
  "Hundreds of Blocks",
];

const CtaProfessional = ({
  title = "Boost Your Workflow Today",
  description = "Experience seamless integration, scalable performance, and a beautiful interface designed to accelerate your business growth.",
  buttonText = "Get Started Now",
  buttonUrl = "https://shadcnblocks.com",
  items = defaultItems,
}: Cta4Props) => {
  return (
    <section className="relative py-20 px-4 bg-background overflow-hidden">
      {/* Optional floating circles for subtle animation */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 15 }).map((_, idx) => (
          <div
            key={idx}
            className="absolute bg-foreground/10 rounded-full animate-float"
            style={{
              width: `${Math.random() * 12 + 8}px`,
              height: `${Math.random() * 12 + 8}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 6 + 4}s`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto relative z-10">
        <div className="flex justify-center">
          <div className="max-w-5xl">
            <div className="flex flex-col md:flex-row items-start justify-between gap-10 bg-card/80 border-2 border-border rounded-3xl p-8 lg:p-16 shadow-2xl hover:shadow-3xl transition-shadow duration-500">
              {/* Left side: heading + description + button */}
              <div className="md:w-1/2 flex flex-col gap-6">
                <h4 className="text-3xl md:text-4xl font-extrabold text-gradient">
                  {title}
                </h4>
                <p className="text-muted-foreground text-lg">{description}</p>
                <Button
                  className="mt-4 w-fit bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transition-transform duration-300"
                  asChild
                >
                  <a
                    href={buttonUrl}
                    target="_blank"
                    className="flex items-center gap-2"
                  >
                    {buttonText} <ArrowRight className="size-4" />
                  </a>
                </Button>
              </div>

              {/* Right side: animated features list */}
              <div className="md:w-1/3 flex flex-col gap-4">
                {items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 text-foreground font-medium opacity-0 animate-fade-up"
                    style={{ animationDelay: `${idx * 150}ms` }}
                  >
                    <Check className="text-primary size-5 animate-bounce-slow" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .text-gradient {
          background: linear-gradient(90deg, var(--primary), var(--accent));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        @keyframes float {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-15px) translateX(10px);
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

        @keyframes fadeUp {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-up {
          animation: fadeUp 0.6s forwards;
        }

        @keyframes bounceSlow {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-4px);
          }
        }
        .animate-bounce-slow {
          animation: bounceSlow 2s infinite;
        }
      `}</style>
    </section>
  );
};

export default CtaProfessional;
