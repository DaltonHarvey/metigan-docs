import { CodeBlock } from "@/components/code-block"
import { Callout } from "@/components/callout"
import Link from "next/link"

const settings = [
  ["Host", "smtp.metigan.io"],
  ["Port", "587 (STARTTLS, recommended) · 465 (SSL/TLS) · 2587 (STARTTLS, when 587 is blocked)"],
  ["Username", "metigan"],
  ["Password", "An API key of your workspace (a “Sending only” key is recommended)"],
  ["Encryption", "Required: authentication is only offered after TLS"],
  ["From", "An address on a verified domain of your workspace, or onboarding@metigan.io"],
]

const headers = [
  ["X-Metigan-Type", "transactional or marketing. Without it, a message to one recipient is transactional."],
  ["X-Metigan-Track-Opens", "true or false: track opens (HTML messages)."],
  ["X-Metigan-Track-Clicks", "true or false: track link clicks (HTML messages)."],
  ["X-Metigan-Unsubscribe", "true or false: add the one-click List-Unsubscribe header."],
]

const replies = [
  ["250", "Accepted: OK queued as <emailId>"],
  ["535 5.7.8", "Wrong user name or API key (revoked or expired keys too)"],
  ["553 5.7.1", "The From domain is not verified in this workspace"],
  ["550 5.7.1", "Sending is paused for this account"],
  ["452 4.2.2", "Daily limit of the free plan reached: retry tomorrow"],
  ["552 5.2.2", "Monthly quota exhausted"],
  ["552 5.3.4", "Message larger than 30 MB, or an attachment over 7 MB / more than 10 attachments"],
  ["451 4.7.1", "Sending rate limit: slow down and retry"],
  ["451 4.3.0", "Temporary failure: retry (the Message-ID prevents duplicates)"],
]

export default function SMTPGuidePage() {
  return (
    <div className="space-y-12">
      <div className="space-y-4 pb-6 border-b">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">SMTP Relay</h1>
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl">
          Send through Metigan from anything that speaks SMTP — Supabase Auth, WordPress, Laravel, Django, legacy systems —
          with no SDK. Messages go through the same pipeline as the API: quota, verified senders, suppressions, tracking and logs.
        </p>
      </div>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight scroll-mt-20">Connection settings</h2>
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-sm">
            <tbody>
              {settings.map(([k, v]) => (
                <tr key={k} className="border-b last:border-0">
                  <td className="py-3 px-4 font-medium whitespace-nowrap">{k}</td>
                  <td className="py-3 px-4 text-muted-foreground">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Callout variant="tip" title="Get a password">
          <p>
            Create an API key in the dashboard (<strong>SMTP</strong> → <strong>Create SMTP key</strong>, or <strong>API Keys</strong>) with the
            &ldquo;Sending only&rdquo; permission. The whole key is shown once, when it is created. See{" "}
            <Link href="/docs/authentication" className="text-primary hover:underline font-medium">Authentication</Link>.
          </p>
        </Callout>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight scroll-mt-20">Examples</h2>
        <h3 className="text-xl font-semibold">Supabase Auth</h3>
        <CodeBlock language="text" fileName="Authentication → Emails → SMTP Settings" code={`Sender email:  no-reply@yourdomain.com
Host:          smtp.metigan.io
Port number:   587
Username:      metigan
Password:      YOUR_API_KEY`} />
        <h3 className="text-xl font-semibold">Nodemailer</h3>
        <CodeBlock language="typescript" fileName="mailer.ts" code={`import nodemailer from "nodemailer"

const transporter = nodemailer.createTransport({
  host: "smtp.metigan.io",
  port: 587,
  secure: false, // STARTTLS
  requireTLS: true,
  auth: { user: "metigan", pass: process.env.METIGAN_API_KEY },
})

await transporter.sendMail({
  from: "no-reply@yourdomain.com",
  to: "user@example.com",
  subject: "Welcome",
  html: "<p>Hi!</p>",
  headers: { "X-Metigan-Type": "transactional" },
})`} />
        <h3 className="text-xl font-semibold">Laravel</h3>
        <CodeBlock language="bash" fileName=".env" code={`MAIL_MAILER=smtp
MAIL_HOST=smtp.metigan.io
MAIL_PORT=587
MAIL_USERNAME=metigan
MAIL_PASSWORD=YOUR_API_KEY
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=no-reply@yourdomain.com`} />
        <h3 className="text-xl font-semibold">Django</h3>
        <CodeBlock language="python" fileName="settings.py" code={`EMAIL_BACKEND = "django.core.mail.backends.smtp.EmailBackend"
EMAIL_HOST = "smtp.metigan.io"
EMAIL_PORT = 587
EMAIL_USE_TLS = True
EMAIL_HOST_USER = "metigan"
EMAIL_HOST_PASSWORD = os.environ["METIGAN_API_KEY"]
DEFAULT_FROM_EMAIL = "no-reply@yourdomain.com"`} />
        <h3 className="text-xl font-semibold">WordPress (WP Mail SMTP)</h3>
        <CodeBlock language="text" fileName="Mailer: Other SMTP" code={`SMTP Host:      smtp.metigan.io
Encryption:     TLS
SMTP Port:      587
Authentication: On
SMTP Username:  metigan
SMTP Password:  YOUR_API_KEY`} />
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight scroll-mt-20">How messages are sent</h2>
        <ul className="list-disc pl-6 space-y-2 text-muted-foreground leading-relaxed">
          <li>The envelope recipients (RCPT TO) decide who receives the message. Each recipient in <code>To</code> gets their own copy; <code>Cc</code> and recipients only in the envelope (Bcc) go with the first one.</li>
          <li>HTML and plain-text bodies are both supported; plain-text-only messages are sent without tracking.</li>
          <li>Attachments and inline images (<code>src=&quot;cid:…&quot;</code>) are kept.</li>
          <li>The <code>Message-ID</code> header makes retries safe: a client that resends after a dropped connection does not send twice.</li>
          <li>Your own <code>X-</code> headers are kept (up to 10); Metigan signs the message with DKIM and sets the bounce address.</li>
          <li>Every message counts against your plan&apos;s quota like an API send and appears in the dashboard with the origin <strong>SMTP</strong>.</li>
        </ul>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight scroll-mt-20">Optional headers</h2>
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-sm">
            <tbody>
              {headers.map(([k, v]) => (
                <tr key={k} className="border-b last:border-0">
                  <td className="py-3 px-4 whitespace-nowrap"><code>{k}</code></td>
                  <td className="py-3 px-4 text-muted-foreground">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight scroll-mt-20">Replies</h2>
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-sm">
            <tbody>
              {replies.map(([k, v]) => (
                <tr key={k} className="border-b last:border-0">
                  <td className="py-3 px-4 whitespace-nowrap"><code>{k}</code></td>
                  <td className="py-3 px-4 text-muted-foreground">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Callout variant="info" title="Limits">
          <p>Up to 1,000 recipients and 49 Cc+Bcc per message, 10 attachments of up to 7 MB, 30 MB per message, and the same sending rate as the API.</p>
        </Callout>
      </section>
    </div>
  )
}
