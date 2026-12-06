import { StepNumber } from "@/components/site/step-number"
import Link from "next/link"
import { CodeBlock } from "@/components/code-block"
import { ArrowRight, Mail, Users, Target, LayoutTemplate, FormInput, Webhook, type LucideIcon } from "lucide-react"

// The landing's language: purple-arc labels before titles, and the feature
// rows of metigan.io (.kc-item, .doc-row): equal cells closed by thin lines,
// icon tiles, 18px titles, 15px text, an "Open" link on the doc links.

const features: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Mail, title: "Email sending", text: "Send transactional and marketing emails with HTML, attachments and templates." },
  { icon: Users, title: "Contact management", text: "Create, update, and manage contacts efficiently. Built-in validation and deduplication." },
  { icon: Target, title: "Audiences", text: "Organize contacts into targeted audiences for better segmentation and campaign management." },
  { icon: LayoutTemplate, title: "Email templates", text: "Create reusable email templates with variable substitution and responsive design support." },
  { icon: FormInput, title: "Form builder", text: "Build custom forms with our drag-and-drop form builder. Collect submissions automatically." },
  { icon: Webhook, title: "Webhooks", text: "Get real-time notifications about email events, form submissions, and more via webhooks." },
]

const paths: { title: string; text: string; href: string }[] = [
  { title: "Installation", href: "/docs/installation", text: "Get started by installing the Metigan SDK in your project. Works with npm, yarn, and pnpm." },
  { title: "Quick start", href: "/docs/quick-start", text: "Send your first email in 5 minutes with our quick start guide. Perfect for developers new to Metigan." },
  { title: "API reference", href: "/docs/api/email", text: "Every SDK method, type and option, with examples." },
  { title: "Guides & tutorials", href: "/docs/guides/sending-emails", text: "Step-by-step guides for OTP codes, transactional email, SMTP, templates and webhooks." },
]

// After the first email: a reading path that goes past Get Started
const next = [
  { title: "Authenticate your requests", text: "Create an API key, keep it in an environment variable and pass it to the client.", href: "/docs/authentication" },
  { title: "Handle errors and limits", text: "What each error code means, when to retry and how rate limits are applied.", href: "/docs/concepts/error-handling" },
  { title: "Listen for events", text: "Receive delivered, opened and bounced events on your server with webhooks.", href: "/docs/guides/webhook-integration" },
  { title: "Start from an example", text: "Working projects for Node.js, Next.js, React, Python, Go and PHP.", href: "/docs/examples/nodejs" },
]

function Head({ label, title, sub }: { label: string; title: string; sub: string }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="site-eyebrow">{label}</span>
      <h2 className="m-0 text-[30px] md:text-[36px] font-medium leading-[1.08] tracking-[-0.04em] text-[var(--k-ffffff)]">{title}</h2>
      <p className="m-0 text-[15px] font-light leading-[1.7] text-muted-foreground">{sub}</p>
    </div>
  )
}

// the icon tile, round as on the rest of the docs
const tile = "mb-7 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--k-a159103255014)] text-[var(--k-d2c0ff)]"

export default function DocsPage() {
  return (
    <div className="not-prose flex flex-col gap-20">
      <header className="flex flex-col gap-5">
        <h1 className="m-0 text-[44px] md:text-[56px] font-medium leading-[1.02] tracking-[-0.04em] text-[var(--k-ffffff)]">
          Welcome to <em className="text-gradient-brand not-italic">Metigan</em>
        </h1>
        <p className="m-0 max-w-[680px] text-[17px] font-light leading-[1.7] text-[var(--k-a6a1b5)]">
          Metigan sends transactional and marketing email through an API, an SMTP relay and SDKs for Node.js, Python, Go and PHP.
          These docs cover setup, every endpoint and the common tasks.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/docs/quick-start" className="site-btn !h-11 !px-5">Quick start <ArrowRight className="h-4 w-4" /></Link>
          <Link href="/docs/api/email" className="site-btn-ghost !h-11 !px-5">API reference</Link>
        </div>
      </header>

      <section className="flex flex-col gap-8">
        <Head label="Features" title="Key features" sub="What you can build with the API and the SDKs" />
        <div className="grid gap-px border-y border-[var(--gl)] bg-[var(--gl)] sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex flex-col bg-background px-6 py-8 lg:p-8">
              <span className={tile}><Icon className="h-5 w-5" strokeWidth={1.5} /></span>
              <h3 className="m-0 text-[18px] font-medium leading-[1.3] tracking-[-0.02em] text-[var(--k-ffffff)]">{title}</h3>
              <p className="mb-0 mt-2 text-[15px] font-light leading-[1.65] text-[var(--k-958fa6)]">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-8">
        <Head label="Start here" title="Get started" sub="Choose your path to start building with Metigan" />
        <div className="grid gap-px border-y border-[var(--gl)] bg-[var(--gl)] md:grid-cols-2">
          {paths.map(({ title, text, href }) => (
            <Link key={href} href={href} className="group flex flex-col bg-background px-6 py-8 transition-colors hover:bg-[var(--k-a255255255004)] lg:p-8">
              <h3 className="m-0 text-[18px] font-medium leading-[1.3] tracking-[-0.02em] text-[var(--k-ffffff)]">{title}</h3>
              <p className="mb-0 mt-2 text-[15px] font-light leading-[1.65] text-[var(--k-958fa6)]">{text}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13px] text-[var(--k-d2c0ff)]">
                Open <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <Head label="Example" title="Quick example" sub="Here's a simple example to get you started. This example initializes the SDK and sends an email in just a few lines of code." />
        <CodeBlock
          language="typescript"
          fileName="example.ts"
          code={`import Metigan from 'metigan';

// Initialize the Metigan client with your API key
const metigan = new Metigan({
  apiKey: 'your_api_key_here'
});

// Send an email
async function sendEmail() {
  try {
    const result = await metigan.email.sendEmail({
      from: 'sender@example.com',
      recipients: ['recipient@example.com'],
      subject: 'Hello from Metigan!',
      content: '<h1>Welcome!</h1><p>This is your first email with Metigan.</p>'
    });

    if ('success' in result && result.success) {
      console.log('Email sent successfully!', result);
    } else {
      console.error('Failed to send email:', result);
    }
  } catch (error) {
    console.error('Error sending email:', error);
  }
}

sendEmail();`}
        />
      </section>

      <section className="flex flex-col gap-8">
        <Head label="Next" title="What's next?" sub="Once your first email is out, these are the pages to read in order" />
        <ol className="m-0 grid list-none gap-px border-y border-[var(--gl)] bg-[var(--gl)] p-0 md:grid-cols-2">
          {next.map((n, i) => (
            <li key={n.title} className="m-0 bg-background p-0">
              <Link href={n.href} className="group flex h-full flex-col px-6 py-8 transition-colors hover:bg-[var(--k-a255255255004)] lg:p-8">
                <StepNumber n={i + 1} />
                <h3 className="mb-0 mt-5 text-[18px] font-medium leading-[1.3] tracking-[-0.02em] text-[var(--k-ffffff)]">{n.title}</h3>
                <p className="mb-0 mt-2 text-[15px] font-light leading-[1.65] text-[var(--k-958fa6)]">{n.text}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13px] text-[var(--k-d2c0ff)]">
                  Read <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
