import { CodeBlock } from "@/components/code-block"
import { Callout } from "@/components/callout"

const requirements: { title: string; text: React.ReactNode }[] = [
  {
    title: "Node.js",
    text: (
      <>
        Version <code>14.0.0</code> or higher is required. You can check your version by running{" "}
        <code>node --version</code>
      </>
    ),
  },
  {
    title: "TypeScript (optional)",
    text: (
      <>
        TypeScript <code>4.0.0</code> or higher is recommended but not required. The SDK works with plain
        JavaScript too.
      </>
    ),
  },
  {
    title: "API key",
    text: (
      <>
        A valid Metigan API key is required. Get one from your{" "}
        <a href="https://app.metigan.io/api-keys" target="_blank" rel="noopener noreferrer" className="font-medium text-[var(--k-d2c0ff)] hover:underline">
          dashboard
        </a>
        .
      </>
    ),
  },
]

export default function InstallationPage() {
  return (
    <div className="space-y-12">
      <div className="space-y-4 pb-6 border-b">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Installation</h1>
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl">
          Install the Metigan SDK in your project using npm, yarn, or pnpm. 
          The SDK is lightweight, type-safe, and works with TypeScript and JavaScript.
        </p>
      </div>

      {/* Installation Methods */}
      <div className="space-y-8">
        <section>
          <h2 className="text-3xl font-bold tracking-tight mb-4 scroll-mt-20">Package Managers</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Choose your preferred package manager and install the Metigan SDK:
          </p>
          <CodeBlock
            language="bash"
            code={`# Using npm
npm install metigan

# Using yarn
yarn add metigan

# Using pnpm
pnpm add metigan`}
          />
        </section>

        <Callout variant="note" title="Current Version">
          <p>
            The current stable version is <code>2.2.1</code>.
            Make sure you're using the latest version for the best experience and latest features.
          </p>
        </Callout>

        <section>
          <h2 className="text-3xl font-bold tracking-tight mb-4 scroll-mt-20">Requirements</h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            Before installing, make sure you have the following prerequisites:
          </p>
          <ol className="not-prose !m-0 grid !list-none gap-px bg-[var(--gl)] !p-0 [&>li]:!mt-0">
            {requirements.map((r, i) => (
              <li key={r.title} className="flex gap-4 bg-background py-6">
                <span className="font-mono text-[13px] text-[var(--k-b9a4ff)]">0{i + 1}</span>
                <span className="flex flex-col gap-1.5">
                  <h3 className="!m-0 !text-[16px] !leading-[1.4] !font-medium !tracking-[-0.015em] text-[var(--k-ffffff)]">{r.title}</h3>
                  <span className="text-[14px] font-light leading-[1.65] text-[var(--k-958fa6)]">{r.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="text-3xl font-bold tracking-tight mb-4 scroll-mt-20">Verifying Installation</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            After installation, verify that the package is installed correctly:
          </p>
          <CodeBlock
            language="typescript"
            fileName="verify-installation.ts"
            code={`import Metigan from 'metigan';

// Check if Metigan is available
console.log('Metigan version:', Metigan.VERSION || '2.2.1');

// Initialize (this will throw if there's an issue)
const metigan = new Metigan({
  apiKey: 'your_api_key'
});

console.log('Metigan SDK installed successfully!');`}
          />
        </section>

        <Callout variant="tip" title="TypeScript Support">
          <p>
            The Metigan SDK is written in TypeScript and includes complete type definitions out of the box. 
            No additional <code>@types</code> package is needed. 
            You'll get full autocomplete and type checking in your IDE.
          </p>
        </Callout>
      </div>
    </div>
  )
}

