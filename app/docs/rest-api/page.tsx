import { CodeBlock } from "@/components/code-block"
import { Callout } from "@/components/callout"
import Link from "next/link"
import { ArrowRight, Mail, Users, Target, LayoutTemplate, FormInput, Key, Zap, ShieldCheck, type LucideIcon } from "lucide-react"

const endpoints: { icon: LucideIcon; title: string; text: string; href: string; routes: [string, string][] }[] = [
  { icon: Mail, title: "Email", text: "Send emails, OTP codes, and transactional messages", href: "/docs/rest-api/email", routes: [["POST", "/email/send"], ["POST", "/otp/send"]] },
  { icon: Users, title: "Contacts", text: "Create, update, and manage contact records", href: "/docs/rest-api/contacts", routes: [["POST", "/contacts"], ["GET", "/contacts"]] },
  { icon: Target, title: "Audiences", text: "Organize contacts into segmented audiences", href: "/docs/rest-api/audiences", routes: [["POST", "/audiences"], ["GET", "/audiences"]] },
  { icon: LayoutTemplate, title: "Templates", text: "Create and manage reusable email templates", href: "/docs/rest-api/templates", routes: [["POST", "/templates"], ["GET", "/templates"]] },
  { icon: FormInput, title: "Forms", text: "Submit form data and manage form configurations", href: "/docs/rest-api/forms", routes: [["POST", "/forms/submit"], ["GET", "/forms"]] },
]

export const metadata = {
  title: "REST API Reference | Metigan",
  description: "Complete REST API documentation for direct HTTP integration with Metigan",
}

export default function RestApiPage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="space-y-4 pb-6 border-b">
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 text-xs font-medium bg-emerald-500/10 text-emerald-500 rounded-full">
            REST API
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">REST API Reference</h1>
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl">
          Complete REST API documentation for integrating Metigan directly via HTTP requests.
          No SDK required - use any programming language or tool.
        </p>
      </div>

      {/* Base URL */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight scroll-mt-20">Base URL</h2>
        <p className="text-muted-foreground">
          All API requests should be made to the following base URL:
        </p>
        <CodeBlock
          language="bash"
          code={`https://api.metigan.io`}
        />
        <Callout variant="info" title="Regional Endpoints">
          <p>
            For improved latency, you can use regional endpoints:
          </p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li><code className="text-sm bg-muted px-1.5 py-0.5 rounded">https://us.api.metigan.io</code> - US East</li>
            <li><code className="text-sm bg-muted px-1.5 py-0.5 rounded">https://eu.api.metigan.io</code> - Europe</li>
          </ul>
        </Callout>
      </section>

      {/* Authentication */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight scroll-mt-20">Authentication</h2>
        <p className="text-muted-foreground">
          Authenticate requests using your API key in the <code className="text-sm bg-muted px-1.5 py-0.5 rounded">x-api-key</code> header:
        </p>
        <CodeBlock
          language="bash"
          fileName="curl"
          code={`curl -X POST https://api.metigan.io/api/email/send \\
  -H "x-api-key: your_api_key_here" \\
  -H "Content-Type: application/json" \\
  -d '{"from": "sender@example.com", "recipients": ["user@example.com"], "subject": "Hello", "content": "<p>Hello World</p>"}'`}
        />
        <Callout variant="warning" title="Keep Your API Key Secret">
          <p>
            Never expose your API key in client-side code. Use environment variables and server-side requests.
          </p>
        </Callout>
      </section>

      {/* Request Format */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight scroll-mt-20">Request Format</h2>
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">Headers</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li><code className="bg-muted px-1 rounded">x-api-key</code> - Your API key (required)</li>
                <li><code className="bg-muted px-1 rounded">Content-Type</code> - application/json</li>
                <li><code className="bg-muted px-1 rounded">Accept</code> - application/json</li>
              </ul>
            </div>
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">Body Format</h3>
              <p className="text-sm text-muted-foreground">
                All request bodies should be JSON encoded. Use <code className="bg-muted px-1 rounded">camelCase</code> for 
                field names.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Response Format */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight scroll-mt-20">Response Format</h2>
        <p className="text-muted-foreground">
          All responses are JSON and include the following structure:
        </p>
        
        <h3 className="text-xl font-semibold mt-6">Success Response</h3>
        <CodeBlock
          language="json"
          fileName="200 OK"
          code={`{
  "success": true,
  "message": "Email sent successfully",
  "data": {
    "trackingId": "mtg-1234567890-0001",
    "emailsRemaining": 9999
  }
}`}
        />

        <h3 className="text-xl font-semibold mt-6">Error Response</h3>
        <CodeBlock
          language="json"
          fileName="400 Bad Request"
          code={`{
  "success": false,
  "error": "VALIDATION_ERROR",
  "message": "Invalid email address format",
  "field": "recipients"
}`}
        />
      </section>

      {/* HTTP Status Codes */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight scroll-mt-20">HTTP Status Codes</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-semibold">Code</th>
                <th className="text-left py-3 px-4 font-semibold">Status</th>
                <th className="text-left py-3 px-4 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-3 px-4"><code className="text-emerald-500">200</code></td>
                <td className="py-3 px-4">OK</td>
                <td className="py-3 px-4 text-muted-foreground">Request successful</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4"><code className="text-emerald-500">201</code></td>
                <td className="py-3 px-4">Created</td>
                <td className="py-3 px-4 text-muted-foreground">Resource created successfully</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4"><code className="text-yellow-500">400</code></td>
                <td className="py-3 px-4">Bad Request</td>
                <td className="py-3 px-4 text-muted-foreground">Invalid request body or parameters</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4"><code className="text-yellow-500">401</code></td>
                <td className="py-3 px-4">Unauthorized</td>
                <td className="py-3 px-4 text-muted-foreground">Missing or invalid API key</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4"><code className="text-yellow-500">403</code></td>
                <td className="py-3 px-4">Forbidden</td>
                <td className="py-3 px-4 text-muted-foreground">Insufficient permissions</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4"><code className="text-yellow-500">404</code></td>
                <td className="py-3 px-4">Not Found</td>
                <td className="py-3 px-4 text-muted-foreground">Resource not found</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4"><code className="text-yellow-500">422</code></td>
                <td className="py-3 px-4">Unprocessable Entity</td>
                <td className="py-3 px-4 text-muted-foreground">Validation error</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4"><code className="text-orange-500">429</code></td>
                <td className="py-3 px-4">Too Many Requests</td>
                <td className="py-3 px-4 text-muted-foreground">Rate limit exceeded</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4"><code className="text-red-500">500</code></td>
                <td className="py-3 px-4">Internal Error</td>
                <td className="py-3 px-4 text-muted-foreground">Server error - please retry</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Rate Limits */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight scroll-mt-20">Rate Limits</h2>
        <p className="text-muted-foreground">
          Rate limits are applied per API key:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-semibold">Plan</th>
                <th className="text-left py-3 px-4 font-semibold">Requests/Second</th>
                <th className="text-left py-3 px-4 font-semibold">Requests/Day</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-3 px-4">Free</td>
                <td className="py-3 px-4">10</td>
                <td className="py-3 px-4">1,000</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4">Pro</td>
                <td className="py-3 px-4">50</td>
                <td className="py-3 px-4">50,000</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4">Growth</td>
                <td className="py-3 px-4">100</td>
                <td className="py-3 px-4">200,000</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4">Business</td>
                <td className="py-3 px-4">200</td>
                <td className="py-3 px-4">Unlimited</td>
              </tr>
            </tbody>
          </table>
        </div>
        <Callout variant="info" title="Rate Limit Headers">
          <p>
            Check these headers in responses:
          </p>
          <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
            <li><code className="bg-muted px-1 rounded">X-RateLimit-Limit</code> - Max requests allowed</li>
            <li><code className="bg-muted px-1 rounded">X-RateLimit-Remaining</code> - Requests remaining</li>
            <li><code className="bg-muted px-1 rounded">X-RateLimit-Reset</code> - Unix timestamp when limit resets</li>
          </ul>
        </Callout>
      </section>

      {/* API Endpoints */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight scroll-mt-20">API Endpoints</h2>
        <p className="text-muted-foreground mb-6">
          Explore the complete API reference for each module:
        </p>
        
        <div className="not-prose grid gap-px bg-[var(--gl)] md:grid-cols-2">
          {endpoints.map(({ icon: Icon, title, text, href, routes }) => (
            <Link
              key={href}
              href={href}
              className="flex flex-col gap-3 bg-background py-7 md:px-7 md:[&:nth-child(odd)]:pl-0 md:[&:last-child:nth-child(odd)]:col-span-2"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--k-a159103255014)] text-[var(--k-d2c0ff)]">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                </span>
                <b className="text-[17px] font-medium tracking-[-0.015em] text-[var(--k-ffffff)]">{title}</b>
                <ArrowRight className="ml-auto h-4 w-4 text-[var(--k-b9a4ff)]" />
              </span>
              <p className="!m-0 text-[14px] font-light !leading-[1.65] text-[var(--k-958fa6)]">{text}</p>
              <span className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[12px]">
                {routes.map(([method, path]) => (
                  <span key={method + path}>
                    <span className={method === "POST" ? "text-emerald-400" : "text-blue-400"}>{method}</span>{" "}
                    <span className="text-[var(--k-a6a1b5)]">{path}</span>
                  </span>
                ))}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Quick Examples */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight scroll-mt-20">Quick Examples</h2>
        
        <h3 className="text-xl font-semibold flex items-center gap-2">
          <Mail className="w-5 h-5 text-primary" />
          Send Email
        </h3>
        <CodeBlock
          language="bash"
          fileName="curl"
          code={`curl -X POST https://api.metigan.io/api/email/send \\
  -H "x-api-key: your_api_key" \\
  -H "Content-Type: application/json" \\
  -d '{
    "from": "Your Company <noreply@yourcompany.com>",
    "recipients": ["user@example.com"],
    "subject": "Welcome to Our Platform!",
    "content": "<h1>Welcome!</h1><p>Thank you for signing up.</p>"
  }'`}
        />

        <Callout variant="info" title="Transactional or marketing">
          <p>
            Set <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">&quot;type&quot;: &quot;transactional&quot;</code> for
            receipts, resets and notifications, or <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">&quot;marketing&quot;</code> for
            newsletters and campaigns. Without it, one recipient is transactional and several are marketing.
          </p>
          <p className="mt-2">
            Transactional mail is delivered first and without an unsubscribe link, so it accepts at most 5 recipients per request
            (more returns <code className="px-1.5 py-0.5 rounded bg-muted text-sm font-mono">400</code>). Each account&apos;s first 500
            transactional emails a day skip the sending-IP warm-up; beyond that they are paced like marketing.
          </p>
        </Callout>

        <h3 className="text-xl font-semibold flex items-center gap-2 mt-8">
          <ShieldCheck className="w-5 h-5 text-primary" />
          Send OTP (Verification Code)
        </h3>
        <CodeBlock
          language="bash"
          fileName="curl"
          code={`curl -X POST https://api.metigan.io/api/otp/send \\
  -H "x-api-key: your_api_key" \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "user@example.com",
    "from": "security@yourapp.com",
    "code": "123456",
    "appName": "YourApp",
    "expiresInMinutes": 10
  }'`}
        />

        <h3 className="text-xl font-semibold flex items-center gap-2 mt-8">
          <Zap className="w-5 h-5 text-primary" />
          Send Transactional Email
        </h3>
        <CodeBlock
          language="bash"
          fileName="curl"
          code={`curl -X POST https://api.metigan.io/api/transactional/send \\
  -H "x-api-key: your_api_key" \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "user@example.com",
    "from": "orders@yourshop.com",
    "subject": "Order Confirmed #12345",
    "content": "<h1>Order Confirmed</h1><p>Your order #12345 has been confirmed.</p>"
  }'`}
        />

        <h3 className="text-xl font-semibold flex items-center gap-2 mt-8">
          <Users className="w-5 h-5 text-primary" />
          Create Contact
        </h3>
        <CodeBlock
          language="bash"
          fileName="curl"
          code={`curl -X POST https://api.metigan.io/api/contacts \\
  -H "x-api-key: your_api_key" \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "audienceId": "aud_123456",
    "tags": ["customer", "newsletter"],
    "status": "subscribed"
  }'`}
        />
      </section>

      {/* SDKs */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight scroll-mt-20">Official SDKs</h2>
        <p className="text-muted-foreground">
          While you can use the REST API directly, we recommend using our official SDKs for the best developer experience:
        </p>
        <div className="grid gap-3 md:grid-cols-3">
          {[
            { name: 'Node.js', pkg: 'npm install metigan' },
            { name: 'Python', pkg: 'pip install metigan' },
            { name: 'PHP', pkg: 'composer require metigan/metigan-php' },
            { name: 'Go', pkg: 'go get github.com/metigan/go' },
            { name: 'Java', pkg: 'com.metigan:metigan-java' },
            { name: 'Angular', pkg: 'npm install @metigan/angular' },
            { name: 'NestJS', pkg: 'npm install @metigan/nestjs' },
          ].map((sdk) => (
            <div key={sdk.name} className="p-4 border rounded-lg">
              <h4 className="font-semibold mb-1">{sdk.name}</h4>
              <code className="text-xs text-muted-foreground">{sdk.pkg}</code>
            </div>
          ))}
        </div>
      </section>

      {/* Support */}
      <section className="space-y-6 pb-8">
        <h2 className="text-3xl font-bold tracking-tight scroll-mt-20">Need Help?</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="p-6 border rounded-lg">
            <h3 className="font-semibold mb-2">Documentation</h3>
            <p className="text-sm text-muted-foreground">
              Read the guides and examples.
            </p>
            <Link href="/docs" className="text-sm text-primary hover:underline mt-2 inline-block">
              Browse Docs →
            </Link>
          </div>
          <div className="p-6 border rounded-lg">
            <h3 className="font-semibold mb-2">Support</h3>
            <p className="text-sm text-muted-foreground">
              Contact our support team for assistance.
            </p>
            <a href="mailto:support@metigan.io" className="text-sm text-primary hover:underline mt-2 inline-block">
              support@metigan.io →
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
