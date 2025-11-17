import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, MessageSquare, Phone, MapPin } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - Trounce",
  description: "Get in touch with our support team. We're here to help!",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6">Get in Touch</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Have a question or need assistance? Our support team is ready to help you 
              get the most out of Trounce.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods & Form */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="p-6 text-center">
              <Mail className="h-10 w-10 mb-4 text-primary mx-auto" />
              <h3 className="text-xl font-semibold mb-2">Email Us</h3>
              <p className="text-muted-foreground mb-2">support@trounceui.com</p>
              <p className="text-sm text-muted-foreground">
                We'll respond within 24 hours
              </p>
            </Card>

            <Card className="p-6 text-center">
              <MessageSquare className="h-10 w-10 mb-4 text-primary mx-auto" />
              <h3 className="text-xl font-semibold mb-2">Live Chat</h3>
              <p className="text-muted-foreground mb-2">Available 9am - 5pm EST</p>
              <p className="text-sm text-muted-foreground">
                Get instant answers to your questions
              </p>
            </Card>

            <Card className="p-6 text-center">
              <Phone className="h-10 w-10 mb-4 text-primary mx-auto" />
              <h3 className="text-xl font-semibold mb-2">Call Us</h3>
              <p className="text-muted-foreground mb-2">+1 (555) 123-4567</p>
              <p className="text-sm text-muted-foreground">
                Monday - Friday, 9am - 5pm EST
              </p>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto">
            <Card className="p-8">
              <h2 className="text-3xl font-bold mb-6">Send us a message</h2>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="John" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    placeholder="How can we help you?"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us more about your inquiry..."
                    rows={6}
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Send Message
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Office Location */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-8">
            <MapPin className="h-12 w-12 mb-4 text-primary mx-auto" />
            <h2 className="text-3xl font-bold mb-4">Visit Our Office</h2>
            <p className="text-lg text-muted-foreground mb-2">
              123 Main Street, Suite 100
            </p>
            <p className="text-lg text-muted-foreground mb-2">
              San Francisco, CA 94105
            </p>
            <p className="text-lg text-muted-foreground">
              United States
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Link */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-4">Looking for quick answers?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Check out our Help Center for instant solutions to common questions.
          </p>
          <Button size="lg" variant="outline" asChild>
            <a href="/help-center">Visit Help Center</a>
          </Button>
        </div>
      </section>
    </div>
  );
}

