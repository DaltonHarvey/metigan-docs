import Link from "next/link"
import { CodeBlock } from "@/components/code-block"
import { ArrowRight, Rocket, BookOpen, Code, Mail, Users, Target, LayoutTemplate, FormInput, Webhook, type LucideIcon } from "lucide-react"

// The landing's language: purple-arc labels before titles, open grids with
// lines only between items, no hover on the items.

const features: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Mail, title: "Email Sending", text: "Send transactional and marketing emails with ease. Support for HTML, attachments, templates, and more." },
  { icon: Users, title: "Contact Management", text: "Create, update, and manage contacts efficiently. Built-in validation and deduplication." },
  { icon: Target, title: "Audiences", text: "Organize contacts into targeted audiences for better segmentation and campaign management." },
  { icon: LayoutTemplate, title: "Email Templates", text: "Create reusable email templates with variable substitution and responsive design support." },
  { icon: FormInput, title: "Form Builder", text: "Build custom forms with our drag-and-drop form builder. Collect submissions automatically." },
  { icon: Webhook, title: "Webhooks", text: "Get real-time notifications about email events, form submissions, and more via webhooks." },
]

const paths: { icon: LucideIcon; title: string; text: string; href: string }[] = [
  { icon: Rocket, title: "Installation", href: "/docs/installation", text: "Get started by installing the Metigan SDK in your project. Works with npm, yarn, and pnpm." },
  { icon: Rocket, title: "Quick Start", href: "/docs/quick-start", text: "Send your first email in 5 minutes with our quick start guide. Perfect for developers new to Metigan." },
  { icon: Code, title: "API Reference", href: "/docs/api/email", text: "Complete API reference for all Metigan SDK methods, types, and options. Comprehensive documentation with examples." },
  { icon: BookOpen, title: "Guides & Tutorials", href: "/docs/guides/sending-emails", text: "Step-by-step guides for common use cases and best practices. Learn how to build powerful email workflows." },
]

const next = [
  { title: "Install the SDK", before: "Read the", link: "Installation Guide", href: "/docs/installation", after: "to set up the SDK in your project" },
  { title: "Send Your First Email", before: "Follow the", link: "Quick Start", href: "/docs/quick-start", after: "to send your first email in minutes" },
  { title: "Explore the API", before: "Explore the", link: "API Reference", href: "/docs/api/email", after: "for detailed documentation of all methods" },
  { title: "Learn Best Practices", before: "Check out our", link: "Guides", href: "/docs/guides/sending-emails", after: "for best practices and advanced techniques" },
]

function Head({ label, title, sub }: { label: string; title: string; sub: string }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="site-eyebrow">{label}</span>
      <h2 className="m-0 text-[30px] md:text-[36px] font-medium leading-[1.08] tracking-[-0.04em] text-white">{title}</h2>
      <p className="m-0 text-[15px] font-light leading-[1.7] text-muted-foreground">{sub}</p>
    </div>
  )
}

const icon = "flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(159,103,255,0.14)] text-[#d2c0ff]"

export default function DocsPage() {
  return (
    <div className="not-prose flex flex-col gap-20">
      <header className="flex flex-col gap-5">
        <h1 className="m-0 text-[44px] md:text-[56px] font-medium leading-[1.02] tracking-[-0.04em] text-white">
          Welcome to <em className="text-gradient-brand not-italic">Metigan</em>
        </h1>
        <p className="m-0 max-w-[680px] text-[17px] font-light leading-[1.7] text-[#a6a1b5]">
          Metigan is a powerful email infrastructure platform that provides everything you need to send transactional and marketing emails at scale.
          Our SDK makes it easy to integrate Metigan into your applications with just a few lines of code.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/docs/quick-start" className="site-btn !h-11 !px-5">Quick Start <ArrowRight className="h-4 w-4" /></Link>
          <Link href="/docs/api/email" className="site-btn-ghost !h-11 !px-5">API Reference</Link>
        </div>
      </header>

      <section className="flex flex-col gap-8">
        <Head label="Features" title="Key Features" sub="Everything you need to build powerful email experiences" />
        <div className="grid gap-px bg-[var(--gl)] sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex flex-col gap-3 bg-background py-7 sm:px-7 sm:first:pl-0 lg:[&:nth-child(3n+1)]:pl-0">
              <span className={icon}><Icon className="h-[18px] w-[18px]" strokeWidth={1.8} /></span>
              <b className="mt-1 text-[16px] font-medium tracking-[-0.015em] text-white">{title}</b>
              <p className="m-0 text-[14px] font-light leading-[1.65] text-[#958fa6]">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-8">
        <Head label="Start here" title="Get Started" sub="Choose your path to start building with Metigan" />
        <div className="grid gap-px bg-[var(--gl)] md:grid-cols-2">
          {paths.map(({ icon: Icon, title, text, href }) => (
            <Link key={href} href={href} className="flex flex-col gap-3 bg-background py-7 md:px-7 md:[&:nth-child(odd)]:pl-0">
              <span className="flex items-center gap-3">
                <span className={icon}><Icon className="h-[18px] w-[18px]" strokeWidth={1.8} /></span>
                <b className="text-[17px] font-medium tracking-[-0.015em] text-white">{title}</b>
                <ArrowRight className="ml-auto h-4 w-4 text-[#b9a4ff]" />
              </span>
              <p className="m-0 text-[14px] font-light leading-[1.65] text-[#958fa6]">{text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <Head label="Example" title="Quick Example" sub="Here's a simple example to get you started. This example initializes the SDK and sends an email in just a few lines of code." />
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
        <Head label="Next" title="What's Next?" sub="Continue your journey with these recommended guides" />
        <ol className="m-0 grid list-none gap-px bg-[var(--gl)] p-0 md:grid-cols-2">
          {next.map((n, i) => (
            <li key={n.title} className="flex gap-4 bg-background py-6 md:px-7 md:[&:nth-child(odd)]:pl-0">
              <span className="font-mono text-[13px] text-[#b9a4ff]">0{i + 1}</span>
              <span className="flex flex-col gap-1.5">
                <b className="text-[15px] font-medium text-white">{n.title}</b>
                <span className="text-[14px] font-light leading-[1.65] text-[#958fa6]">
                  {n.before} <Link href={n.href} className="font-medium text-[#d2c0ff] hover:underline">{n.link}</Link> {n.after}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
