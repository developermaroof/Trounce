import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FileText, Image, Video, Calendar } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Content Management - Trounce",
  description: "Manage all your creative assets and posts in one place with Trounce's powerful content management system.",
};

export default function ContentPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6">Content Management</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Manage all your creative assets and posts in one centralized hub. 
              Upload, organize, and schedule your content effortlessly.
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

      {/* Features Grid */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Content Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <FileText className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Text Content</h3>
              <p className="text-muted-foreground">
                Create and store captions, blog posts, and social media copy. 
                Organize your text content with tags and folders for easy access.
              </p>
            </Card>

            <Card className="p-8">
              <Image className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Image Library</h3>
              <p className="text-muted-foreground">
                Upload and manage your images. Access stock photos from Unsplash, 
                Pexels, Pixabay, and more. All in one place.
              </p>
            </Card>

            <Card className="p-8">
              <Video className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Video Management</h3>
              <p className="text-muted-foreground">
                Store and organize your video content. Preview videos before 
                posting and manage multiple formats for different platforms.
              </p>
            </Card>

            <Card className="p-8">
              <Calendar className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Content Calendar</h3>
              <p className="text-muted-foreground">
                Visualize your content pipeline with our intuitive calendar view. 
                Plan weeks or months ahead with drag-and-drop scheduling.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Content Management?</h2>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                  1
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Centralized Asset Library</h3>
                <p className="text-muted-foreground">
                  Keep all your images, videos, and content in one organized library. 
                  No more searching through multiple folders or platforms.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                  2
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Easy Collaboration</h3>
                <p className="text-muted-foreground">
                  Share content with team members and clients. Get approvals quickly 
                  with built-in commenting and feedback tools.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                  3
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Smart Organization</h3>
                <p className="text-muted-foreground">
                  Use tags, folders, and custom categories to organize your content. 
                  Find what you need instantly with powerful search.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to organize your content?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Start managing your social media content like a pro today.
          </p>
          <Button size="lg" asChild>
            <Link href="/signup">Start Free Trial</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

