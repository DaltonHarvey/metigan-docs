import { CodeBlock } from "@/components/code-block"
import { Callout } from "@/components/callout"
import Link from "next/link"
import { Cells, type CellItem } from "@/components/site/open-list"

const guides: CellItem[] = [
  { title: "OTP emails", href: "/docs/guides/otp-emails", text: "Send verification codes with built-in rate limiting and template support" },
  { title: "Transactional emails", href: "/docs/guides/transactional-emails", text: "Welcome emails, password resets, order confirmations, and more" },
]

const practices: CellItem[] = [
  { title: "Use templates", text: "Create reusable templates for consistent branding and easier maintenance. Templates support variables and make it easy to update designs without changing code." },
  { title: "Handle errors gracefully", text: "Always check for success and handle errors appropriately. Use type guards for type safety and implement retry logic for transient errors." },
  { title: "Monitor rate limits", text: "Monitor rate limit headers and implement queuing for high-volume sends. Respect rate limits to ensure reliable delivery." },
]

export default function SendingEmailsGuidePage() {
  return (
    <div className="space-y-12">
      <div className="space-y-4 pb-6 border-b">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Sending emails guide</h1>
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl">
          Complete guide to sending emails with Metigan. Learn best practices, advanced techniques, 
          and common patterns for sending transactional and marketing emails.
        </p>
      </div>

      {/* Related Guides */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Specialized guides</h2>
        <Cells items={guides} />
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight scroll-mt-20">Basic email sending</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Start with the basics. See the <Link href="/docs/quick-start" className="text-primary hover:underline font-medium">Quick Start guide</Link> for your first email.
        </p>
        <CodeBlock
          language="typescript"
          fileName="basic-send.ts"
          code={`import Metigan from 'metigan';

const metigan = new Metigan({
  apiKey: process.env.METIGAN_API_KEY!
});

const result = await metigan.email.sendEmail({
  from: 'sender@example.com',
  recipients: ['recipient@example.com'],
  subject: 'Hello!',
  content: '<p>This is a simple email.</p>'
});`}
        />
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight scroll-mt-20">Best practices</h2>
        <Cells items={practices} cols={3} />
      </section>

      <Callout variant="note">
        <p>
          Every option and parameter is listed in the <Link href="/docs/api/email">Email API reference</Link>.
        </p>
      </Callout>
    </div>
  )
}

