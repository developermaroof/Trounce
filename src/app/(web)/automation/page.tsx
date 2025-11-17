import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Workflow, Cog, RefreshCw, Zap } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Automation - Trounce",
  description: "Automate repetitive marketing tasks and save hours every week.",
};

export default function AutomationPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6">Marketing Automation</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Automate repetitive marketing tasks and workflows. Set up rules once 
              and let the system handle the rest automatically.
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
          <h2 className="text-3xl font-bold text-center mb-12">Automation Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <Workflow className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Workflow Builder</h3>
              <p className="text-muted-foreground">
                Create custom automation workflows with our visual builder. 
                No coding required - just drag, drop, and configure.
              </p>
            </Card>

            <Card className="p-8">
              <RefreshCw className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Auto-Posting</h3>
              <p className="text-muted-foreground">
                Set up rules to automatically post content at optimal times. 
                Keep your feed active without manual intervention.
              </p>
            </Card>

            <Card className="p-8">
              <Cog className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Smart Rules</h3>
              <p className="text-muted-foreground">
                Create intelligent rules based on triggers and conditions. 
                Automate responses, tagging, and content distribution.
              </p>
            </Card>

            <Card className="p-8">
              <Zap className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Quick Actions</h3>
              <p className="text-muted-foreground">
                Set up one-click actions for common tasks. Save time on 
                repetitive operations with pre-configured shortcuts.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">Save hours every week</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Focus on strategy while automation handles the execution.
          </p>
          <Button size="lg" asChild>
            <Link href="/signup">Start Automating</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

