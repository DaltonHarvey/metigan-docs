import { StepNumber } from "@/components/site/step-number"
import Link from "next/link"
import { CodeBlock } from "@/components/code-block"
import { ArrowRight, Mail, Users, Target, LayoutTemplate, FormInput, Webhook, type LucideIcon } from "lucide-react"

// The docs' landing page, laid out like metigan.io's home (metigan-home-v2):
// the same 1160px container, centred section heads (eyebrow, 50px title, 17px
// lead), 136px between sections, hatched bands between groups, and the same
// grids: three columns for the features (.kc-row3), four for the steps
// (.kc-row4), 40px cells divided by thin lines. One column below 980px.

const features: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Mail, title: "Email Sending", text: "Send transactional and marketing emails with HTML, attachments and templates." },
  { icon: Users, title: "Contact Management", text: "Create, update, and manage contacts efficiently. Built-in validation and deduplication." },
  { icon: Target, title: "Audiences", text: "Organize contacts into targeted audiences for better segmentation and campaign management." },
  { icon: LayoutTemplate, title: "Email Templates", text: "Create reusable email templates with variable substitution and responsive design support." },
  { icon: FormInput, title: "Form Builder", text: "Build custom forms with our drag-and-drop form builder. Collect submissions automatically." },
  { icon: Webhook, title: "Webhooks", text: "Get real-time notifications about email events, form submissions, and more via webhooks." },
]

const paths: { title: string; text: string; href: string }[] = [
  { title: "Installation", href: "/docs/installation", text: "Get started by installing the Metigan SDK in your project. Works with npm, yarn, and pnpm." },
  { title: "Quick Start", href: "/docs/quick-start", text: "Send your first email in 5 minutes with our quick start guide. Perfect for developers new to Metigan." },
  { title: "API Reference", href: "/docs/api/email", text: "Every SDK method, type and option, with examples." },
  { title: "Guides & Tutorials", href: "/docs/guides/sending-emails", text: "Step-by-step guides for OTP codes, transactional email, SMTP, templates and webhooks." },
]

// After the first email: a reading path that goes past Get Started
const next = [
  { title: "Authenticate your requests", text: "Create an API key, keep it in an environment variable and pass it to the client.", href: "/docs/authentication" },
  { title: "Handle errors and limits", text: "What each error code means, when to retry and how rate limits are applied.", href: "/docs/concepts/error-handling" },
  { title: "Listen for events", text: "Receive delivered, opened and bounced events on your server with webhooks.", href: "/docs/guides/webhook-integration" },
  { title: "Start from an example", text: "Working projects for Node.js, Next.js, React, Python, Go and PHP.", href: "/docs/examples/nodejs" },
]

// the landing's container (.wrap) and section rhythm (.sec)
const wrap = "mx-auto w-full max-w-[1160px] px-5 min-[981px]:px-10"
const sec = "py-20 min-[861px]:py-[88px] min-[981px]:py-[136px]"
// the landing's cell (.kc-item): 40px, 32px by 24px on phones
const cell = "flex flex-col bg-background px-6 py-8 min-[981px]:p-10"
const cellTitle = "m-0 text-[18px] font-medium leading-[1.3] tracking-[-0.015em] text-[var(--k-ffffff)]"
const cellText = "mb-0 mt-2 text-[15px] font-light leading-[1.65] text-[var(--k-958fa6)]"
// grids divided by thin lines, one column below 980px like the landing
const grid = "mt-16 grid gap-px border-y border-[var(--gl)] bg-[var(--gl)]"

// the landing's section head (.hd): centred eyebrow, title and lead
function Head({ label, title, sub }: { label: string; title: string; sub: string }) {
  return (
    <div className="mx-auto flex max-w-[760px] flex-col items-center gap-4 text-center">
      <span className="site-eyebrow">{label}</span>
      <h2 className="m-0 text-[32px] font-medium leading-[1.06] tracking-[-0.04em] text-[var(--k-ffffff)] min-[861px]:text-[36px] min-[981px]:text-[50px]">{title}</h2>
      <p className="m-0 text-[17px] font-light leading-[1.7] text-[var(--k-a6a1b5)]">{sub}</p>
    </div>
  )
}

// the landing's hatched band between groups of sections
function Band() {
  return <div className="site-hb border-t border-[var(--gl)]" aria-hidden />
}

// the icon tile, round as on the rest of the docs
const tile = "mb-7 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--k-a159103255014)] text-[var(--k-d2c0ff)]"

export default function DocsPage() {
  return (
    <div className="flex flex-col">
      <section>
        <div className={`${wrap} flex flex-col items-center gap-7 pb-16 pt-20 text-center min-[981px]:pb-24 min-[981px]:pt-32`}>
          <h1 className="m-0 text-[44px] font-medium leading-[1.02] tracking-[-0.035em] text-[var(--k-ffffff)] min-[861px]:text-[46px] min-[981px]:text-[74px]">
            Welcome to <em className="text-gradient-brand not-italic">Metigan</em>
          </h1>
          <p className="m-0 max-w-[620px] text-[18px] font-light leading-[1.7] text-[var(--k-a6a1b5)]">
            Metigan sends transactional and marketing email through an API, an SMTP relay and SDKs for Node.js, Python, Go and PHP.
            These docs cover setup, every endpoint and the common tasks.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/docs/quick-start" className="site-btn !h-[52px] !px-7">Quick Start <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/docs/api/email" className="site-btn-ghost !h-[52px] !px-6">API Reference</Link>
          </div>
        </div>
      </section>

      <Band />

      <section className={sec}>
        <div className={wrap}>
          <Head label="Key features" title="Key Features" sub="What you can build with the API and the SDKs" />
          <div className={`${grid} min-[981px]:grid-cols-3`}>
            {features.map(({ icon: Icon, title, text }) => (
              <div key={title} className={cell}>
                <span className={tile}><Icon className="h-5 w-5" strokeWidth={1.5} /></span>
                <h3 className={cellTitle}>{title}</h3>
                <p className={cellText}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${sec} border-t border-[var(--gl)]`}>
        <div className={wrap}>
          <Head label="Getting started" title="Get Started" sub="Choose your path to start building with Metigan" />
          <div className={`${grid} min-[981px]:grid-cols-4`}>
            {paths.map(({ title, text, href }, i) => (
              <Link key={href} href={href} className={`group ${cell} transition-colors hover:bg-[var(--k-a255255255004)]`}>
                <StepNumber n={i + 1} />
                <h3 className={`${cellTitle} mt-6`}>{title}</h3>
                <p className={cellText}>{text}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[13px] text-[var(--k-d2c0ff)]">
                  Open <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Band />

      <section className={sec}>
        <div className={wrap}>
          <Head label="Example" title="Quick Example" sub="Initialize the SDK and send an email in a few lines of code." />
          <div className="mx-auto mt-16 max-w-[860px]">
            <CodeBlock
              className="!my-0"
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
          </div>
        </div>
      </section>

      <section className={`${sec} border-t border-[var(--gl)]`}>
        <div className={wrap}>
          <Head label="Next" title="What's Next?" sub="Once your first email is out, these are the pages to read in order" />
          <ol className={`${grid} m-0 list-none p-0 min-[981px]:grid-cols-4`}>
            {next.map((n, i) => (
              <li key={n.title} className="m-0 flex bg-background p-0">
                <Link href={n.href} className={`group ${cell} w-full transition-colors hover:bg-[var(--k-a255255255004)]`}>
                  <StepNumber n={i + 1} />
                  <h3 className={`${cellTitle} mt-6`}>{n.title}</h3>
                  <p className={cellText}>{n.text}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[13px] text-[var(--k-d2c0ff)]">
                    Read <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  )
}
