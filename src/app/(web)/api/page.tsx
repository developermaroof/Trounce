import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Code, Webhook, Database, Lock } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "API - Trounce",
  description: "Build custom solutions on top of our powerful API.",
};

export default function APIPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6">Powerful API</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Build custom solutions on top of our platform. Full REST API access 
              with comprehensive documentation and developer support.
            </p>
            <div className="mt-8 flex gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/signup">Get API Access</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#docs">View Documentation</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">API Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <Code className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">RESTful API</h3>
              <p className="text-muted-foreground">
                Modern REST API with JSON responses. Easy to integrate with any 
                programming language or framework.
              </p>
            </Card>

            <Card className="p-8">
              <Webhook className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Webhooks</h3>
              <p className="text-muted-foreground">
                Real-time notifications via webhooks. Get instant updates when 
                posts are published or events occur.
              </p>
            </Card>

            <Card className="p-8">
              <Database className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Full Data Access</h3>
              <p className="text-muted-foreground">
                Access all your data programmatically. Posts, analytics, schedules, 
                and more - everything available via API.
              </p>
            </Card>

            <Card className="p-8">
              <Lock className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Secure Authentication</h3>
              <p className="text-muted-foreground">
                OAuth 2.0 and API key authentication. Enterprise-grade security 
                with rate limiting and access controls.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">API Capabilities</h2>
          <div className="space-y-4">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-2">Content Management</h3>
              <p className="text-muted-foreground">
                Create, update, and delete posts programmatically. Upload media, 
                schedule posts, and manage your content library.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-2">Analytics & Reporting</h3>
              <p className="text-muted-foreground">
                Pull engagement metrics, follower growth, and performance data. 
                Build custom dashboards and reports.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-2">Account Management</h3>
              <p className="text-muted-foreground">
                Connect and manage social media accounts. Handle authentication 
                and permissions programmatically.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">Start building today</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Get instant API access with your Trounce account.
          </p>
          <Button size="lg" asChild>
            <Link href="/signup">Get Started</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

