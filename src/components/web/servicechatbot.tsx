"use client";

import { useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import Image from "next/image";
import { Play } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Flag {
  src: string;
  pos: string;
  country: string;
}

const FLAGS: Flag[] = [
  {
    src: "/img/canada-300x300.webp",
    pos: "top-4 right-12 md:top-10 md:right-36",
    country: "Canada",
  },
  {
    src: "/img/germany-300x300.webp",
    pos: "top-32 right-24 md:top-40 md:right-80",
    country: "Germany",
  },
  {
    src: "/img/italy-300x300.webp",
    pos: "top-64 right-16 md:top-72 md:right-72",
    country: "Italy",
  },
  {
    src: "/img/spain-300x300.webp",
    pos: "top-40 right-4 md:top-48 md:right-10",
    country: "Spain",
  },
  {
    src: "/img/sweden-150x150.png",
    pos: "top-80 right-10 md:top-96 md:right-40",
    country: "Sweden",
  },
  {
    src: "/img/united-kingdom-300x300.webp",
    pos: "top-56 right-24 md:top-72 md:right-96",
    country: "United Kingdom",
  },
  {
    src: "/img/united-states-300x300.webp",
    pos: "top-[350px] right-20 md:top-[420px] md:right-72",
    country: "United States",
  },
];

export default function CommunityService() {
  const [openVideo, setOpenVideo] = useState(false);
  const [openChat, setOpenChat] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [0, 600], [10, -10]);
  const rotateY = useTransform(x, [0, 600], [-10, 10]);

  return (
    <section
      className="relative w-full min-h-[95vh] overflow-hidden bg-background"
      onMouseMove={(e) => {
        x.set(e.clientX);
        y.set(e.clientY);
      }}
    >
      <div className="max-w-7xl mx-auto h-full flex flex-col md:flex-row items-center px-4 md:px-8 pt-16 md:pt-0">
        {/* LEFT TEXT AREA */}
        <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
          <p className="text-sm tracking-widest text-muted-foreground font-semibold uppercase">
            Join the Community
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
            Millions across 40+
            <br className="hidden md:block" /> countries rely on
            <br className="hidden md:block" /> our services
          </h1>

          <p className="text-muted-foreground max-w-md mx-auto md:mx-0">
            Dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit
            aspernatur aut odit aut fugit.
          </p>

          <div className="flex items-center justify-center md:justify-start gap-4 pt-4 flex-wrap">
            <Button size="lg" className="px-8">
              About Us
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() => setOpenVideo(true)}
              className="flex items-center gap-2"
            >
              <div className="w-10 h-10 flex items-center justify-center bg-muted rounded-full">
                <Play className="h-4 w-4 fill-current" />
              </div>
              <span>Video Presentation</span>
            </Button>
          </div>
        </div>

        {/* RIGHT FLOATING ANIMATED FLAGS */}
        <motion.div
          style={{ rotateX, rotateY }}
          className="relative w-full md:w-1/2 h-[400px] md:h-[600px] mt-10 md:mt-0"
        >
          <Image
            src="/img/dotted-circle (1).webp"
            alt="rings"
            width={650}
            height={650}
            className="opacity-60 absolute right-0 top-0 w-full md:w-[600px]"
          />

          {FLAGS.map((flag, index) => (
            <motion.div
              key={`${flag.country}-${index}`}
              style={{ x: rotateY, y: rotateX }}
              className={`absolute ${flag.pos}`}
            >
              <Image
                src={flag.src}
                alt={`${flag.country} flag`}
                width={70}
                height={70}
                className="rounded-full shadow-xl"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* VIDEO DIALOG */}
      <Dialog open={openVideo} onOpenChange={setOpenVideo}>
        <DialogContent className="max-w-2xl p-0 gap-0">
          <DialogHeader className="sr-only">
            <DialogTitle>Video Presentation</DialogTitle>
          </DialogHeader>
          <div className="relative w-full aspect-video bg-muted rounded-t-lg overflow-hidden">
            <iframe
              src="https://player.vimeo.com/video/282496707"
              title="Video Presentation"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* CHAT DIALOG */}
      <Dialog open={openChat} onOpenChange={setOpenChat}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Chat Support</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="border border-border p-4 h-40 rounded-md overflow-y-auto text-muted-foreground bg-muted/50">
              <p className="text-sm">Hello! How can we help you today?</p>
            </div>
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Type your message..."
                className="flex-1"
              />
              <Button onClick={() => setOpenChat(false)}>Send</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
