import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Users, Award, Briefcase, Shield } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "For Professionals - Trounce",
  description: "Tools tailored for marketing teams, agencies, and professionals.",
};

export default function ProfessionalsPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6">Built for Professionals</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Enterprise-grade tools designed for marketing teams, agencies, and professionals 
              who demand power, flexibility, and reliability.
            </p>
            <div className="mt-8 flex gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/signup">Get Started</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Professional Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <Users className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Team Collaboration</h3>
              <p className="text-muted-foreground">
                Work seamlessly with your team. Assign tasks, set permissions, 
                and manage workflows for multiple clients.
              </p>
            </Card>

            <Card className="p-8">
              <Briefcase className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Client Management</h3>
              <p className="text-muted-foreground">
                Manage multiple client accounts from one dashboard. Switch between 
                workspaces and maintain separate billing.
              </p>
            </Card>

            <Card className="p-8">
              <Award className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">White Label Options</h3>
              <p className="text-muted-foreground">
                Brand the platform as your own. Custom domains, logos, and 
                colors for a professional client experience.
              </p>
            </Card>

            <Card className="p-8">
              <Shield className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Advanced Security</h3>
              <p className="text-muted-foreground">
                Enterprise-grade security with SSO, 2FA, and role-based access control. 
                Keep client data safe and compliant.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">Scale your agency with confidence</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join leading agencies and teams who trust Trounce for their social media management.
          </p>
          <Button size="lg" asChild>
            <Link href="/signup">Start Free Trial</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

