import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Clock, Calendar, Repeat, Zap } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scheduling - Trounce",
  description: "Plan and automate your social calendar with Trounce's intelligent scheduling system.",
};

export default function SchedulingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6">Social Media Scheduling</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Plan and automate your social calendar. Schedule posts across all platforms 
              and never miss the perfect time to engage with your audience.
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
          <h2 className="text-3xl font-bold text-center mb-12">Scheduling Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <Calendar className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Visual Calendar</h3>
              <p className="text-muted-foreground">
                See your entire content schedule at a glance. Drag and drop posts 
                to reschedule, and plan months ahead with our intuitive calendar.
              </p>
            </Card>

            <Card className="p-8">
              <Clock className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Best Time to Post</h3>
              <p className="text-muted-foreground">
                Get AI-powered suggestions for optimal posting times based on your 
                audience's activity patterns and engagement history.
              </p>
            </Card>

            <Card className="p-8">
              <Repeat className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Recurring Posts</h3>
              <p className="text-muted-foreground">
                Set up posts to repeat automatically. Perfect for daily tips, 
                weekly updates, or monthly newsletters.
              </p>
            </Card>

            <Card className="p-8">
              <Zap className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Queue Management</h3>
              <p className="text-muted-foreground">
                Build a content queue and let our system automatically post at 
                optimal times. Set it and forget it.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">How Scheduling Works</h2>
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                  1
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Create Your Content</h3>
                <p className="text-muted-foreground">
                  Write your post, add images or videos, and customize it for each social platform.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                  2
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Choose Your Time</h3>
                <p className="text-muted-foreground">
                  Pick a specific time or let our AI suggest the best posting times based on engagement data.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                  3
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Schedule & Relax</h3>
                <p className="text-muted-foreground">
                  Your posts will go live automatically. Get notifications when they're published and track performance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Why Schedule with Trounce?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-3">Save Time</h3>
              <p className="text-muted-foreground">
                Batch create content in one sitting and schedule it for the entire week or month.
              </p>
            </Card>
            <Card className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-3">Stay Consistent</h3>
              <p className="text-muted-foreground">
                Never miss a post. Maintain a consistent presence on all your social channels.
              </p>
            </Card>
            <Card className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-3">Reach Global Audiences</h3>
              <p className="text-muted-foreground">
                Schedule posts for different time zones to reach your international followers.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">Start scheduling smarter today</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of marketers who save hours every week with Trounce.
          </p>
          <Button size="lg" asChild>
            <Link href="/signup">Start Free Trial</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

