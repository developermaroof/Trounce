"use client";

import { useState, useEffect } from "react";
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

 const handleScroll = () => {
  const currentScrollY = window.scrollY;
  const goingDown = currentScrollY > lastScrollY;

  if (goingDown && currentScrollY > 80) {
    setIsScrolled(true);
  } else {
    setIsScrolled(false);
  }

  setLastScrollY(currentScrollY);
};


  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <section className="py-0">
      <div className="lg:container px-4 mx-auto">
      <nav
  className={`
    fixed top-4 left-1/2 transform -translate-x-1/2 bg-white 
    border border-gray-200 rounded-xl shadow-md transition-all duration-300 
    z-50 w-full
    ${isScrolled 
      ? "max-w-[60%] px-4" 
      : "max-w-[80%] px-8"
    }
  `}
>

          <div
            className={`flex items-center justify-between transition-all duration-300 py-3`}
          >
            <Link
              href="/"
              className="flex items-center gap-2 transition-transform duration-300"
            >
              <span className="text-lg text-black rounded-full px-4 py-2 ml-4 font-semibold tracking-tighter">
                {process.env.NEXT_PUBLIC_APP_NAME}
              </span>
            </Link>

            <NavigationMenu className="hidden lg:block">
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
                    href="/#integrations"
                    className={navigationMenuTriggerStyle()}
                  >
                    Integrations
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink
                    href="/#testimonials"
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

            {/* Desktop Buttons (above 1236px) */}
            <div
              className={`hidden xl:flex items-center mr-4 transition-all duration-300 flex-nowrap ${
                isScrolled ? "space-x-1" : "space-x-4"
              }`}
            >
              <ModeToggle />
              <Button variant="outline" asChild>
                <Link href="/login">Sign in</Link>
              </Button>
              <Button asChild>
                <Link href="/signup">Start for free</Link>
              </Button>
            </div>

            {/* Sheet Trigger for screens <= 1236px */}
            <Sheet>
              <div className="xl:hidden ml-auto mr-4">
                <ModeToggle />
              </div>
              <SheetTrigger asChild className="xl:hidden">
                <Button variant="outline" size="icon">
                  <MenuIcon className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="top" className="max-h-screen overflow-auto">
                <SheetHeader>
                  <SheetTitle>
                    <Link href="/" className="flex items-center gap-2">
                      <span className="text-lg font-semibold tracking-tighter">
                        {process.env.NEXT_PUBLIC_APP_NAME}
                      </span>
                    </Link>
                  </SheetTitle>
                </SheetHeader>

                <div className="flex flex-col p-4">
                  <Accordion type="single" collapsible className="mt-4 mb-2">
                    <AccordionItem value="solutions" className="border-none">
                      <AccordionTrigger className="text-base hover:no-underline">
                        Features
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="grid md:grid-cols-2">
                          {features?.map((feature, index) => (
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

                  <div className="flex flex-col gap-4">
                    <Link href="/#integrations" className="font-medium">
                      Integrations
                    </Link>
                    <Link href="/#testimonials" className="font-medium">
                      Testimonials
                    </Link>
                    <Link href="/#faqs" className="font-medium">
                      FAQs
                    </Link>
                  </div>

                  {/* Buttons inside Sheet */}
                  <div className="mt-6 flex flex-col gap-2">
                    <Button variant="outline" asChild>
                      <Link href="/login">Sign in</Link>
                    </Button>
                    <Button asChild>
                      <Link href="/signup">Start for free</Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>
    </section>
  );
};

export default Navbar;
