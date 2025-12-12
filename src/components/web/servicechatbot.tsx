"use client";

import { useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import Image from "next/image";
import { Dialog } from "@headlessui/react";

// FULLY RESPONSIVE + CLEAN + SMOOTH ANIMATIONS
export default function CommunityService() {
  const [openVideo, setOpenVideo] = useState(false);
  const [openChat, setOpenChat] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [0, 600], [10, -10]);
  const rotateY = useTransform(x, [0, 600], [-10, 10]);

  const flags = [
    {
      src: "/img/canada-300x300.webp",
      pos: "top-4 right-12 md:top-10 md:right-36",
    }, // USA
    {
      src: "/img/germany-300x300.webp",
      pos: "top-32 right-24 md:top-40 md:right-80",
    }, // UK
    {
      src: "/img/italy-300x300.webp",
      pos: "top-64 right-16 md:top-72 md:right-72",
    }, // Canada
    {
      src: "/img/spain-300x300.webp",
      pos: "top-40 right-4 md:top-48 md:right-10",
    }, // Australia
    {
      src: "/img/sweden-150x150.png",
      pos: "top-80 right-10 md:top-96 md:right-40",
    }, // Germany
    {
      src: "/img/united-kingdom-300x300.webp",
      pos: "top-56 right-24 md:top-72 md:right-96",
    }, // Italy
    {
      src: "/img/united-states-300x300.webp",
      pos: "top-[350px] right-20 md:top-[420px] md:right-72",
    }, // Sweden
  ];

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
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-xl font-semibold shadow-lg hover:bg-primary/90 transition">
              About Us
            </button>

            <button
              onClick={() => setOpenVideo(true)}
              className="flex items-center gap-2 bg-card px-4 py-3 rounded-full shadow hover:shadow-md transition"
            >
              <div className="w-10 h-10 flex items-center justify-center bg-muted text-foreground rounded-full text-xl">
                ▶
              </div>
              <span className="font-medium text-foreground">
                Video Presentation
              </span>
            </button>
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

          {flags.map((f, i) => (
            <motion.div
              key={i}
              style={{ x: rotateY, y: rotateX }}
              className={`absolute ${f.pos}`}
            >
              <Image
                src={f.src}
                alt="flag"
                width={70}
                height={70}
                className="rounded-full shadow-xl"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* VIDEO POPUP */}
      <Dialog
        open={openVideo}
        onClose={() => setOpenVideo(false)}
        className="fixed inset-0 z-50"
      >
        <div className="flex items-center justify-center min-h-screen bg-background/60 backdrop-blur-sm p-4">
          <div className="bg-card p-4 rounded-xl w-full max-w-2xl shadow-xl">
            <iframe
              width="100%"
              height="350"
              src="https://player.vimeo.com/video/282496707"
              title="Vimeo Video"
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="rounded-lg"
            />

            <button
              className="mt-4 w-full py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
              onClick={() => setOpenVideo(false)}
            >
              Close
            </button>
          </div>
        </div>
      </Dialog>

      {/* CHAT POPUP */}
      <Dialog
        open={openChat}
        onClose={() => setOpenChat(false)}
        className="fixed inset-0 z-50"
      >
        <div className="flex items-center justify-center min-h-screen bg-background/50 backdrop-blur-sm p-4">
          <div className="bg-card p-6 rounded-xl w-full max-w-md shadow-xl">
            <h2 className="text-xl font-bold mb-4 text-foreground">
              Chat Support
            </h2>
            <div className="border border-border p-3 h-40 rounded-md overflow-y-auto text-muted-foreground bg-muted">
              Hello! How can we help you today?
            </div>
            <input
              type="text"
              placeholder="Type your message..."
              className="mt-3 w-full border border-border rounded-md p-2 bg-input text-foreground"
            />
            <button
              className="mt-4 w-full py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
              onClick={() => setOpenChat(false)}
            >
              Close
            </button>
          </div>
        </div>
      </Dialog>
    </section>
  );
}
