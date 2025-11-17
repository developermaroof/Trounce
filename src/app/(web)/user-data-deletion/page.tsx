import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "User Data Deletion - Trounce App",
  description:
    "Request deletion of your personal data from Trounce App. Learn about your data rights and how to permanently remove your information from our platform.",
};

export default function UserDataDeletionPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="prose prose-lg max-w-none">
          <h1 className="text-4xl font-bold mb-8">User Data Deletion</h1>
          <p className="text-muted-foreground mb-8">
            <strong>Last updated:</strong> {new Date().toLocaleDateString()}
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              Your Right to Data Deletion
            </h2>
            <p className="mb-4">
              At Trounce App, we respect your privacy and your right to control
              your personal data. You have the right to request the deletion of
              your personal information from our systems at any time. This page
              explains how to exercise this right and what happens when you
              request data deletion.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              What Data Will Be Deleted
            </h2>
            <p className="mb-4">
              When you request data deletion, we will remove the following
              information:
            </p>

            <h3 className="text-xl font-medium mb-3">Account Information</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>Your account profile and personal details</li>
              <li>Email address and contact information</li>
              <li>Account preferences and settings</li>
              <li>Login credentials and authentication data</li>
            </ul>

            <h3 className="text-xl font-medium mb-3">Content and Activity</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>All posts, drafts, and scheduled content</li>
              <li>Media files and uploads</li>
              <li>AI-generated content and suggestions</li>
              <li>Analytics data and performance metrics</li>
              <li>Usage logs and activity history</li>
            </ul>

            <h3 className="text-xl font-medium mb-3">
              Social Media Connections
            </h3>
            <ul className="list-disc pl-6 mb-4">
              <li>Connected social media account tokens</li>
              <li>Social media posting history</li>
              <li>Platform-specific settings and configurations</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              What Data May Be Retained
            </h2>
            <p className="mb-4">
              In certain circumstances, we may be required to retain some data:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>
                Financial records for accounting and tax purposes (up to 7
                years)
              </li>
              <li>
                Data required for legal compliance or regulatory requirements
              </li>
              <li>Anonymized usage statistics that cannot identify you</li>
              <li>
                Backup data that will be automatically purged within 30 days
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              How to Request Data Deletion
            </h2>

            <h3 className="text-xl font-medium mb-3">
              Method 1: Through Your Account
            </h3>
            <ol className="list-decimal pl-6 mb-4">
              <li>Log into your Trounce App account</li>
              <li>Go to Settings → Account Management</li>
              <li>Click "Delete Account"</li>
              <li>Confirm your request by entering your password</li>
              <li>Your account and data will be deleted within 30 days</li>
            </ol>

            <h3 className="text-xl font-medium mb-3">
              Method 2: Contact Support
            </h3>
            <p className="mb-4">
              If you cannot access your account, you can request deletion by:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Emailing us at privacy@trounceapp.com</li>
              <li>Including "Data Deletion Request" in the subject line</li>
              <li>Providing your account email address</li>
              <li>Including any additional identifying information</li>
            </ul>

            <h3 className="text-xl font-medium mb-3">
              Method 3: Data Deletion Form
            </h3>
            <div className="bg-muted p-6 rounded-lg mb-4">
              <p className="mb-4">
                Complete the form below to request data deletion:
              </p>
              <form className="space-y-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="reason"
                    className="block text-sm font-medium mb-2"
                  >
                    Reason for Deletion (Optional)
                  </label>
                  <select
                    id="reason"
                    name="reason"
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                  >
                    <option value="">Select a reason</option>
                    <option value="privacy-concerns">Privacy concerns</option>
                    <option value="no-longer-needed">No longer needed</option>
                    <option value="switching-platforms">
                      Switching to another platform
                    </option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="additional-info"
                    className="block text-sm font-medium mb-2"
                  >
                    Additional Information
                  </label>
                  <textarea
                    id="additional-info"
                    name="additional-info"
                    rows={4}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                    placeholder="Any additional information that might help us process your request..."
                  />
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="confirm"
                    name="confirm"
                    required
                    className="mr-2"
                  />
                  <label htmlFor="confirm" className="text-sm">
                    I confirm that I want to permanently delete my account and
                    all associated data. This action cannot be undone.
                  </label>
                </div>
                <button
                  type="submit"
                  className="w-full bg-destructive text-destructive-foreground py-2 px-4 rounded-md hover:bg-destructive/90 transition-colors"
                >
                  Submit Deletion Request
                </button>
              </form>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Processing Timeline</h2>
            <p className="mb-4">
              Here's what happens after you submit a deletion request:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>
                <strong>Immediate:</strong> Your account is deactivated and you
                cannot log in
              </li>
              <li>
                <strong>Within 24 hours:</strong> We send a confirmation email
              </li>
              <li>
                <strong>Within 7 days:</strong> Most of your data is removed
                from active systems
              </li>
              <li>
                <strong>Within 30 days:</strong> All personal data is
                permanently deleted
              </li>
              <li>
                <strong>Backup cleanup:</strong> Backup data is purged in the
                next scheduled cleanup cycle
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Before You Delete</h2>
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 p-4 rounded-lg mb-4">
              <h3 className="text-lg font-semibold mb-2 text-yellow-800 dark:text-yellow-200">
                ⚠️ Important Considerations
              </h3>
              <ul className="list-disc pl-6 text-yellow-700 dark:text-yellow-300">
                <li>This action is permanent and cannot be undone</li>
                <li>
                  You will lose access to all your scheduled posts and content
                </li>
                <li>Your social media accounts will be disconnected</li>
                <li>Any active subscriptions will be cancelled</li>
                <li>
                  You will need to create a new account if you want to use
                  Trounce App again
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Alternative Options</h2>
            <p className="mb-4">
              Before requesting complete deletion, consider these alternatives:
            </p>

            <h3 className="text-xl font-medium mb-3">Account Deactivation</h3>
            <p className="mb-4">
              Temporarily deactivate your account instead of permanent deletion.
              This allows you to:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Keep your data for future use</li>
              <li>Reactivate your account later</li>
              <li>Maintain your subscription benefits</li>
            </ul>

            <h3 className="text-xl font-medium mb-3">Data Export</h3>
            <p className="mb-4">
              Export your data before deletion to keep a copy for your records.
              You can export:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>All your posts and content</li>
              <li>Analytics and performance data</li>
              <li>Account settings and preferences</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Third-Party Data</h2>
            <p className="mb-4">
              Please note that deleting your Trounce App account does not
              automatically delete data from:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>
                Social media platforms (Facebook, Instagram, Twitter, LinkedIn)
              </li>
              <li>Payment processors (Stripe, PayPal)</li>
              <li>Analytics services (Google Analytics, etc.)</li>
              <li>Email marketing platforms</li>
            </ul>
            <p className="mb-4">
              You may need to separately request data deletion from these
              services if desired.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
            <p className="mb-4">
              If you have questions about data deletion or need assistance with
              your request:
            </p>
            <div className="bg-muted p-4 rounded-lg">
              <p className="mb-2">
                <strong>Privacy Team:</strong> privacy@trounceapp.com
              </p>
              <p className="mb-2">
                <strong>Support Team:</strong> support@trounceapp.com
              </p>
              <p className="mb-2">
                <strong>Response Time:</strong> Within 24 hours
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
