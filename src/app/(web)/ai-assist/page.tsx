import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain, Lightbulb, TrendingUp, Target } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Assist - Trounce",
  description: "Smart suggestions powered by machine learning to optimize your social media strategy.",
};

export default function AIAssistPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6">AI-Powered Assistance</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Smart suggestions powered by machine learning. Get intelligent recommendations 
              to optimize your social media performance.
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
          <h2 className="text-3xl font-bold text-center mb-12">AI Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <Brain className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Smart Recommendations</h3>
              <p className="text-muted-foreground">
                Get AI-powered content suggestions based on trends, your audience, 
                and past performance metrics.
              </p>
            </Card>

            <Card className="p-8">
              <Lightbulb className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Content Ideas</h3>
              <p className="text-muted-foreground">
                Never run out of ideas. Our AI analyzes your niche and suggests 
                relevant topics your audience will love.
              </p>
            </Card>

            <Card className="p-8">
              <TrendingUp className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Performance Insights</h3>
              <p className="text-muted-foreground">
                Understand what works and what doesn't. Get actionable insights 
                to improve your engagement rates.
              </p>
            </Card>

            <Card className="p-8">
              <Target className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Audience Analysis</h3>
              <p className="text-muted-foreground">
                Learn about your audience's preferences and behavior patterns 
                to create more targeted content.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">Work smarter with AI</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let artificial intelligence handle the heavy lifting while you focus on creativity.
          </p>
          <Button size="lg" asChild>
            <Link href="/signup">Experience AI Assist</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

