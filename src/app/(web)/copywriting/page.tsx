import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PenTool, Sparkles, Languages, Hash } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Copywriting - Trounce",
  description: "Generate engaging content with AI-powered copywriting tools for social media.",
};

export default function CopywritingPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6">AI-Powered Copywriting</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Generate engaging content with AI. Create captions, blog posts, and social media 
              copy in seconds with our advanced language models.
            </p>
            <div className="mt-8 flex gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/signup">Get Started</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/login">Sign In</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Copywriting Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <PenTool className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Caption Generator</h3>
              <p className="text-muted-foreground">
                Turn a simple description into engaging captions. Get multiple variations 
                and choose the one that fits your brand voice.
              </p>
            </Card>

            <Card className="p-8">
              <Languages className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">26 Languages</h3>
              <p className="text-muted-foreground">
                Generate content in 26 different languages. Reach global audiences 
                with localized content that resonates.
              </p>
            </Card>

            <Card className="p-8">
              <Hash className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Hashtag Generator</h3>
              <p className="text-muted-foreground">
                Get relevant hashtag suggestions based on your content. Increase 
                reach and discoverability across platforms.
              </p>
            </Card>

            <Card className="p-8">
              <Sparkles className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Content Expansion</h3>
              <p className="text-muted-foreground">
                Turn short ideas into full blog posts. Expand bullet points into 
                detailed content with AI assistance.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">Never face writer's block again</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let AI help you create compelling content that engages your audience.
          </p>
          <Button size="lg" asChild>
            <Link href="/signup">Try AI Copywriting Free</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

