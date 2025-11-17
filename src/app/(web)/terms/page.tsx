import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service - Trounce App",
  description:
    "Read the Terms of Service for Trounce App, our AI-powered social media management platform. Understand your rights and responsibilities when using our service.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="prose prose-lg max-w-none">
          <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
          <p className="text-muted-foreground mb-8">
            <strong>Last updated:</strong> {new Date().toLocaleDateString()}
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              1. Acceptance of Terms
            </h2>
            <p className="mb-4">
              Welcome to Trounce App ("we," "our," or "us"). These Terms of
              Service ("Terms") govern your use of our AI-powered social media
              management platform and related services (collectively, the
              "Service"). By accessing or using Trounce App, you agree to be
              bound by these Terms.
            </p>
            <p className="mb-4">
              If you do not agree to these Terms, please do not use our Service.
              We reserve the right to modify these Terms at any time, and your
              continued use of the Service constitutes acceptance of any
              changes.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              2. Description of Service
            </h2>
            <p className="mb-4">
              Trounce App is a comprehensive social media management platform
              that provides:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>AI-powered content generation and optimization</li>
              <li>
                Social media scheduling and publishing across multiple platforms
              </li>
              <li>Analytics and performance tracking</li>
              <li>Team collaboration and client management tools</li>
              <li>Integration with major social media platforms</li>
              <li>Content calendar and planning features</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              3. User Accounts and Registration
            </h2>

            <h3 className="text-xl font-medium mb-3">3.1 Account Creation</h3>
            <p className="mb-4">
              To use Trounce App, you must create an account by providing
              accurate and complete information. You are responsible for
              maintaining the confidentiality of your account credentials and
              for all activities that occur under your account.
            </p>

            <h3 className="text-xl font-medium mb-3">
              3.2 Account Requirements
            </h3>
            <ul className="list-disc pl-6 mb-4">
              <li>You must be at least 13 years old to create an account</li>
              <li>You must provide a valid email address</li>
              <li>
                You are responsible for keeping your account information up to
                date
              </li>
              <li>
                You may not create multiple accounts to circumvent restrictions
              </li>
            </ul>

            <h3 className="text-xl font-medium mb-3">3.3 Account Security</h3>
            <p className="mb-4">
              You must immediately notify us of any unauthorized use of your
              account or any other breach of security. We are not liable for any
              loss or damage arising from your failure to protect your account
              credentials.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              4. Acceptable Use Policy
            </h2>

            <h3 className="text-xl font-medium mb-3">4.1 Permitted Uses</h3>
            <p className="mb-4">You may use Trounce App to:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Manage your own social media accounts</li>
              <li>
                Create and schedule content for legitimate business purposes
              </li>
              <li>Collaborate with team members and clients</li>
              <li>Analyze social media performance and metrics</li>
            </ul>

            <h3 className="text-xl font-medium mb-3">4.2 Prohibited Uses</h3>
            <p className="mb-4">You may not use Trounce App to:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Violate any applicable laws or regulations</li>
              <li>Post spam, malicious content, or inappropriate material</li>
              <li>Impersonate others or misrepresent your identity</li>
              <li>Interfere with or disrupt the Service</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Use the Service for any illegal or unauthorized purpose</li>
              <li>
                Violate the terms of service of connected social media platforms
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              5. Content and Intellectual Property
            </h2>

            <h3 className="text-xl font-medium mb-3">5.1 Your Content</h3>
            <p className="mb-4">
              You retain ownership of all content you create, upload, or publish
              through Trounce App ("Your Content"). By using our Service, you
              grant us a limited license to use Your Content solely to provide
              the Service to you.
            </p>

            <h3 className="text-xl font-medium mb-3">
              5.2 Content Responsibility
            </h3>
            <p className="mb-4">
              You are solely responsible for Your Content and must ensure that:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>You have the right to use and publish the content</li>
              <li>The content does not infringe on third-party rights</li>
              <li>
                The content complies with applicable laws and platform policies
              </li>
              <li>The content is accurate and not misleading</li>
            </ul>

            <h3 className="text-xl font-medium mb-3">
              5.3 AI-Generated Content
            </h3>
            <p className="mb-4">
              Our AI features may generate suggestions, captions, or other
              content based on your input. You are responsible for reviewing and
              approving all AI-generated content before publishing. We do not
              guarantee the accuracy or appropriateness of AI-generated content.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              6. Social Media Platform Integration
            </h2>
            <p className="mb-4">
              Trounce App integrates with various social media platforms. When
              you connect your accounts:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>You must comply with each platform's terms of service</li>
              <li>
                We access only the permissions necessary to provide our Service
              </li>
              <li>
                You can revoke access at any time through platform settings
              </li>
              <li>
                We are not responsible for changes to platform APIs or policies
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              7. Subscription and Payment
            </h2>

            <h3 className="text-xl font-medium mb-3">7.1 Subscription Plans</h3>
            <p className="mb-4">
              Trounce App offers various subscription plans with different
              features and usage limits. Subscription fees are billed in advance
              and are non-refundable except as required by law.
            </p>

            <h3 className="text-xl font-medium mb-3">7.2 Payment Terms</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>All fees are exclusive of applicable taxes</li>
              <li>Payment is due immediately upon subscription or renewal</li>
              <li>We may change pricing with 30 days' notice</li>
              <li>Failed payments may result in service suspension</li>
            </ul>

            <h3 className="text-xl font-medium mb-3">
              7.3 Cancellation and Refunds
            </h3>
            <p className="mb-4">
              You may cancel your subscription at any time. Cancellation takes
              effect at the end of your current billing period. Refunds are
              provided only in accordance with our refund policy or as required
              by applicable law.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              8. Privacy and Data Protection
            </h2>
            <p className="mb-4">
              Your privacy is important to us. Our collection and use of
              personal information is governed by our Privacy Policy, which is
              incorporated into these Terms by reference. By using our Service,
              you consent to the collection and use of information as described
              in our Privacy Policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              9. Service Availability and Modifications
            </h2>

            <h3 className="text-xl font-medium mb-3">
              9.1 Service Availability
            </h3>
            <p className="mb-4">
              We strive to maintain high service availability but do not
              guarantee uninterrupted access. The Service may be temporarily
              unavailable due to maintenance, updates, or technical issues.
            </p>

            <h3 className="text-xl font-medium mb-3">
              9.2 Service Modifications
            </h3>
            <p className="mb-4">
              We reserve the right to modify, suspend, or discontinue any part
              of the Service at any time. We will provide reasonable notice of
              significant changes that affect your use of the Service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              10. Limitation of Liability
            </h2>
            <p className="mb-4">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, TROUNCE APP SHALL NOT BE
              LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR
              PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS,
              DATA, OR USE, ARISING FROM YOUR USE OF THE SERVICE.
            </p>
            <p className="mb-4">
              Our total liability for any claims arising from these Terms or the
              Service shall not exceed the amount you paid us for the Service in
              the 12 months preceding the claim.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">11. Indemnification</h2>
            <p className="mb-4">
              You agree to indemnify and hold harmless Trounce App, its
              officers, directors, employees, and agents from any claims,
              damages, or expenses arising from:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Your use of the Service</li>
              <li>Your violation of these Terms</li>
              <li>Your violation of any third-party rights</li>
              <li>
                Your Content or any content you publish through the Service
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">12. Termination</h2>

            <h3 className="text-xl font-medium mb-3">
              12.1 Termination by You
            </h3>
            <p className="mb-4">
              You may terminate your account at any time by contacting us or
              using the account deletion feature in your settings.
            </p>

            <h3 className="text-xl font-medium mb-3">12.2 Termination by Us</h3>
            <p className="mb-4">
              We may terminate or suspend your account immediately if you
              violate these Terms or engage in conduct that we determine is
              harmful to our Service or other users.
            </p>

            <h3 className="text-xl font-medium mb-3">
              12.3 Effect of Termination
            </h3>
            <p className="mb-4">
              Upon termination, your right to use the Service ceases
              immediately. We may delete your account and data in accordance
              with our data retention policies.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              13. Dispute Resolution
            </h2>

            <h3 className="text-xl font-medium mb-3">13.1 Governing Law</h3>
            <p className="mb-4">
              These Terms are governed by and construed in accordance with the
              laws of [Jurisdiction], without regard to conflict of law
              principles.
            </p>

            <h3 className="text-xl font-medium mb-3">
              13.2 Dispute Resolution Process
            </h3>
            <p className="mb-4">
              Any disputes arising from these Terms or the Service shall be
              resolved through binding arbitration in accordance with the rules
              of [Arbitration Organization]. The arbitration shall be conducted
              in [Location].
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              14. General Provisions
            </h2>

            <h3 className="text-xl font-medium mb-3">14.1 Entire Agreement</h3>
            <p className="mb-4">
              These Terms, together with our Privacy Policy, constitute the
              entire agreement between you and Trounce App regarding the
              Service.
            </p>

            <h3 className="text-xl font-medium mb-3">14.2 Severability</h3>
            <p className="mb-4">
              If any provision of these Terms is found to be unenforceable, the
              remaining provisions will remain in full force and effect.
            </p>

            <h3 className="text-xl font-medium mb-3">14.3 Waiver</h3>
            <p className="mb-4">
              Our failure to enforce any provision of these Terms does not
              constitute a waiver of that provision.
            </p>

            <h3 className="text-xl font-medium mb-3">14.4 Assignment</h3>
            <p className="mb-4">
              You may not assign or transfer your rights under these Terms
              without our prior written consent. We may assign these Terms
              without restriction.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              15. Contact Information
            </h2>
            <p className="mb-4">
              If you have any questions about these Terms of Service, please
              contact us:
            </p>
            <div className="bg-muted p-4 rounded-lg">
              <p className="mb-2">
                <strong>Legal Team:</strong> legal@trounceapp.com
              </p>
              <p className="mb-2">
                <strong>Support Team:</strong> support@trounceapp.com
              </p>
              <p className="mb-2">
                <strong>General Inquiries:</strong> hello@trounceapp.com
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
