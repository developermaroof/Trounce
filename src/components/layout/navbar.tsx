"use client";

import { useState, useEffect, useCallback } from "react";
import { MenuIcon } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Link from "next/link";
import { ModeToggle } from "../shared/theme-toggle";
import { ThemeCustomizer } from "../shared/theme-customizer";
import { cn } from "@/lib/utils";

export interface FeatureItem {
  title: string;
  description: string;
  href: string;
}

export interface ResourcesItem {
  title: string;
  description: string;
  href: string;
}

interface NavbarProps {
  features: FeatureItem[];
  resources: ResourcesItem[];
}

const Navbar = ({ features, resources }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Smooth shrink on scroll
  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    setLastScrollY((prevScrollY) => {
      const goingDown = currentScrollY > prevScrollY;

      if (goingDown && currentScrollY > 60) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      return currentScrollY;
    });
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <section className="py-0">
      <div className="lg:container px-4 mx-auto">
        <nav
          className={cn(
            "fixed top-4 left-1/2 -translate-x-1/2",
            "bg-card/80 backdrop-blur-xl border-2 border-border rounded-xl shadow-md",
            "z-50",
            "transition-all duration-500 ease-in-out",
            isScrolled
              ? "w-[74%] max-w-5xl px-4 py-2"
              : "w-[94%] max-w-6xl px-4 py-3"
          )}
          role="navigation"
          aria-label="Main navigation"
        >
          <div
            className={cn(
              "flex items-center transition-all duration-500 px-2",
              isScrolled ? "gap-2" : "gap-6"
            )}
          >
            <Link
              href="/"
              className="flex items-center transition-transform duration-300 hover:scale-105 shrink-0"
              aria-label="Home"
            >
              <span className="text-lg text-foreground font-semibold tracking-tighter">
                {process.env.NEXT_PUBLIC_APP_NAME}
              </span>
            </Link>

            <NavigationMenu
              className="hidden xl:block !flex-none"
              viewport={true}
            >
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Features</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-[600px] grid-cols-2 p-3">
                      {features?.map((feature, index) => (
                        <NavigationMenuLink
                          href={feature.href}
                          key={index}
                          className="rounded-md p-3 transition-colors hover:bg-muted/70"
                        >
                          <div>
                            <p className="mb-1 font-semibold text-foreground">
                              {feature.title}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {feature.description}
                            </p>
                          </div>
                        </NavigationMenuLink>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink
                    href="/pricing"
                    className={navigationMenuTriggerStyle()}
                  >
                    Pricing
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink
                    href="/integrations"
                    className={navigationMenuTriggerStyle()}
                  >
                    Integrations
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink
                    href="/testimonials"
                    className={navigationMenuTriggerStyle()}
                  >
                    Testimonials
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-[600px] grid-cols-2 p-3">
                      {resources?.map((feature, index) => (
                        <NavigationMenuLink
                          href={feature.href}
                          key={index}
                          className="rounded-md p-3 transition-colors hover:bg-muted/70"
                        >
                          <div>
                            <p className="mb-1 font-semibold text-foreground">
                              {feature.title}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {feature.description}
                            </p>
                          </div>
                        </NavigationMenuLink>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {/* Desktop Buttons */}
            <div
              className={cn(
                "hidden xl:flex items-center transition-all duration-500 ml-auto",
                isScrolled ? "gap-2" : "gap-3"
              )}
            >
              <ThemeCustomizer />
              <ModeToggle />
              <Button variant="outline" asChild>
                <Link href="/login">Sign in</Link>
              </Button>
              <Button asChild>
                <Link href="/signup">Start for free</Link>
              </Button>
            </div>

            {/* Mobile Menu */}
            <div className="xl:hidden flex items-center gap-2 ml-auto">
              <ThemeCustomizer />
              <ModeToggle />

              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" aria-label="Open menu">
                    <MenuIcon className="h-4 w-4" />
                  </Button>
                </SheetTrigger>

                <SheetContent side="top" className="max-h-screen overflow-auto">
                  <SheetHeader>
                    <SheetTitle>
                      <Link href="/" className="flex items-center gap-2">
                        <span className="text-lg font-semibold tracking-tighter text-foreground">
                          {process.env.NEXT_PUBLIC_APP_NAME}
                        </span>
                      </Link>
                    </SheetTitle>
                  </SheetHeader>

                  <div className="flex flex-col p-4 space-y-4">
                    {/* Features Accordion */}
                    {features && features.length > 0 && (
                      <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="features" className="border-none">
                          <AccordionTrigger className="text-base font-medium hover:no-underline text-foreground">
                            Features
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="grid grid-cols-1 gap-2 pt-2">
                              {features.map((feature, index) => (
                                <Link
                                  href={feature.href}
                                  key={index}
                                  className="rounded-md p-3 transition-colors hover:bg-muted/70"
                                >
                                  <div>
                                    <p className="mb-1 font-semibold text-foreground">
                                      {feature.title}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                      {feature.description}
                                    </p>
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    )}

                    {/* Resources Accordion */}
                    {resources && resources.length > 0 && (
                      <Accordion type="single" collapsible className="w-full">
                        <AccordionItem
                          value="resources"
                          className="border-none"
                        >
                          <AccordionTrigger className="text-base font-medium hover:no-underline text-foreground">
                            Resources
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="grid grid-cols-1 gap-2 pt-2">
                              {resources.map((resource, index) => (
                                <Link
                                  href={resource.href}
                                  key={index}
                                  className="rounded-md p-3 transition-colors hover:bg-muted/70"
                                >
                                  <div>
                                    <p className="mb-1 font-semibold text-foreground">
                                      {resource.title}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                      {resource.description}
                                    </p>
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    )}

                    {/* Simple Links */}
                    <div className="flex flex-col gap-3 pt-2">
                      <Link
                        href="/pricing"
                        className="text-base font-medium text-foreground hover:text-primary transition-colors py-2"
                      >
                        Pricing
                      </Link>
                      <Link
                        href="/integrations"
                        className="text-base font-medium text-foreground hover:text-primary transition-colors py-2"
                      >
                        Integrations
                      </Link>
                      <Link
                        href="/testimonials"
                        className="text-base font-medium text-foreground hover:text-primary transition-colors py-2"
                      >
                        Testimonials
                      </Link>
                      <Link
                        href="/faqs"
                        className="text-base font-medium text-foreground hover:text-primary transition-colors py-2"
                      >
                        FAQs
                      </Link>
                    </div>

                    {/* Auth Buttons */}
                    <div className="flex flex-col gap-3 pt-4 border-t border-border">
                      <Button variant="outline" asChild className="w-full">
                        <Link href="/login">Sign in</Link>
                      </Button>
                      <Button asChild className="w-full">
                        <Link href="/signup">Start for free</Link>
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </nav>
      </div>
    </section>
  );
};

export default Navbar;
