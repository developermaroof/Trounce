import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - Trounce App",
  description:
    "Learn how Trounce App protects your privacy and handles your data when using our AI-powered social media management platform.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="prose prose-lg max-w-none">
          <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
          <p className="text-muted-foreground mb-8">
            <strong>Last updated:</strong> {new Date().toLocaleDateString()}
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
            <p className="mb-4">
              Welcome to Trounce App ("we," "our," or "us"). We are committed to
              protecting your privacy and ensuring the security of your personal
              information. This Privacy Policy explains how we collect, use,
              disclose, and safeguard your information when you use our
              AI-powered social media management platform.
            </p>
            <p className="mb-4">
              By using Trounce App, you agree to the collection and use of
              information in accordance with this policy. If you do not agree
              with our policies and practices, please do not use our service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              2. Information We Collect
            </h2>

            <h3 className="text-xl font-medium mb-3">
              2.1 Personal Information
            </h3>
            <p className="mb-4">
              We may collect the following types of personal information:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Account information (name, email address, password)</li>
              <li>Profile information and preferences</li>
              <li>
                Payment information (processed securely through third-party
                providers)
              </li>
              <li>
                Social media account credentials (for integration purposes)
              </li>
              <li>
                Content you create, schedule, or publish through our platform
              </li>
            </ul>

            <h3 className="text-xl font-medium mb-3">2.2 Usage Information</h3>
            <p className="mb-4">
              We automatically collect certain information about your use of
              Trounce App:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Device information and IP address</li>
              <li>Browser type and version</li>
              <li>Pages visited and time spent on our platform</li>
              <li>Features used and interactions with our AI tools</li>
              <li>Error logs and performance data</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              3. How We Use Your Information
            </h2>
            <p className="mb-4">
              We use your information for the following purposes:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Provide and maintain our social media management services</li>
              <li>Process payments and manage your subscription</li>
              <li>Improve our AI-powered content generation features</li>
              <li>Send you important updates about our service</li>
              <li>Provide customer support and respond to your inquiries</li>
              <li>Analyze usage patterns to enhance our platform</li>
              <li>Ensure security and prevent fraud</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              4. Social Media Integration
            </h2>
            <p className="mb-4">
              Trounce App integrates with various social media platforms
              (Facebook, Instagram, Twitter, LinkedIn) to provide scheduling and
              management services. When you connect your social media accounts:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>
                We access only the permissions necessary to post content and
                retrieve analytics
              </li>
              <li>We do not store your social media passwords</li>
              <li>We use OAuth protocols for secure authentication</li>
              <li>
                You can revoke access at any time through your social media
                account settings
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              5. AI and Content Processing
            </h2>
            <p className="mb-4">
              Our AI features process your content to generate suggestions,
              captions, and hashtags. We:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Use your content solely to provide AI-powered assistance</li>
              <li>
                Do not use your content to train our AI models without explicit
                consent
              </li>
              <li>Implement measures to protect your intellectual property</li>
              <li>Allow you to opt-out of AI processing features</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              6. Data Sharing and Disclosure
            </h2>
            <p className="mb-4">
              We do not sell, trade, or rent your personal information. We may
              share your information only in the following circumstances:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>With your explicit consent</li>
              <li>
                With trusted service providers who assist in operating our
                platform
              </li>
              <li>To comply with legal requirements or court orders</li>
              <li>
                To protect our rights, property, or safety, or that of our users
              </li>
              <li>In connection with a business transfer or acquisition</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">7. Data Security</h2>
            <p className="mb-4">
              We implement industry-standard security measures to protect your
              information:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Encryption of data in transit and at rest</li>
              <li>Regular security audits and updates</li>
              <li>Access controls and authentication protocols</li>
              <li>Secure data centers with physical security measures</li>
              <li>Employee training on data protection best practices</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              8. Your Rights and Choices
            </h2>
            <p className="mb-4">
              You have the following rights regarding your personal information:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Access and review your personal data</li>
              <li>Correct inaccurate or incomplete information</li>
              <li>Request deletion of your account and associated data</li>
              <li>Export your data in a portable format</li>
              <li>Opt-out of marketing communications</li>
              <li>Withdraw consent for data processing</li>
            </ul>
            <p className="mb-4">
              To exercise these rights, please contact us at
              privacy@trounceapp.com or use the data deletion form available at
              /user-data-deletion.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">9. Data Retention</h2>
            <p className="mb-4">
              We retain your personal information only as long as necessary to
              provide our services and fulfill the purposes outlined in this
              policy. When you delete your account, we will remove your personal
              data within 30 days, except where we are required to retain it for
              legal or regulatory purposes.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              10. International Data Transfers
            </h2>
            <p className="mb-4">
              Your information may be transferred to and processed in countries
              other than your own. We ensure appropriate safeguards are in place
              to protect your data in accordance with applicable privacy laws,
              including standard contractual clauses and adequacy decisions.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              11. Children's Privacy
            </h2>
            <p className="mb-4">
              Trounce App is not intended for children under 13 years of age. We
              do not knowingly collect personal information from children under
              13. If you are a parent or guardian and believe your child has
              provided us with personal information, please contact us
              immediately.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              12. Changes to This Privacy Policy
            </h2>
            <p className="mb-4">
              We may update this Privacy Policy from time to time. We will
              notify you of any changes by posting the new Privacy Policy on
              this page and updating the "Last updated" date. We encourage you
              to review this Privacy Policy periodically for any changes.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">13. Contact Us</h2>
            <p className="mb-4">
              If you have any questions about this Privacy Policy or our data
              practices, please contact us:
            </p>
            <div className="bg-muted p-4 rounded-lg">
              <p className="mb-2">
                <strong>Email:</strong> privacy@trounceapp.com
              </p>
              <p className="mb-2">
                <strong>Support:</strong> support@trounceapp.com
              </p>
              <p className="mb-2">
                <strong>Data Protection Officer:</strong> dpo@trounceapp.com
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
