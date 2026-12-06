"use client"

import { useState } from "react"
import { CodeBlock } from "@/components/code-block"
import { cn } from "@/lib/utils"

// The landing's code window: language tabs above one window that runs on
// and fades out at the bottom (no bottom edge).
const languages = [
  { name: "Node.js", lang: "javascript", file: "send.js" },
  { name: "Python", lang: "python", file: "send.py" },
  { name: "Go", lang: "go", file: "main.go" },
  { name: "PHP", lang: "php", file: "send.php" },
  { name: "cURL", lang: "bash", file: "terminal" },
]

const codeExamples: Record<string, string> = {
  "Node.js": `import Metigan from 'metigan';

const metigan = new Metigan({ apiKey: 'your_api_key' });

await metigan.email.sendEmail({
  from: 'hello@example.com',
  recipients: ['user@gmail.com'],
  subject: 'Hello World',
  content: '<p>Welcome to Metigan!</p>'
});`,
  "Python": `from metigan import MetiganClient

client = MetiganClient(api_key="your_api_key")

client.email.send_email(
    from_address="hello@example.com",
    recipients=["user@gmail.com"],
    subject="Hello World",
    content="<p>Welcome to Metigan!</p>"
)`,
  "Go": `package main

import metigan "github.com/metigan/go"

client := metigan.NewClient(metigan.Config{
    APIKey: "your_api_key",
})

client.Email().SendEmail(ctx, metigan.EmailOptions{
    From:       "hello@example.com",
    Recipients: []string{"user@gmail.com"},
    Subject:    "Hello World",
    Content:    "<p>Welcome to Metigan!</p>",
})`,
  "PHP": `<?php
use Metigan\\MetiganClient;

$client = new MetiganClient('your_api_key');

$client->email()->sendEmail(
    fromAddress: 'hello@example.com',
    recipients: ['user@gmail.com'],
    subject: 'Hello World',
    content: '<p>Welcome to Metigan!</p>'
);`,
  "cURL": `curl -X POST 'https://api.metigan.io/api/email/send' \\
  -H 'X-Api-Key: your_api_key' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "from": "hello@example.com",
    "recipients": ["user@gmail.com"],
    "subject": "Hello World",
    "content": "<p>Welcome to Metigan!</p>"
  }'`,
}

export function CodeWindow() {
  const [active, setActive] = useState(languages[0])
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-1" role="tablist" aria-label="Language">
        {languages.map((l) => (
          <button
            key={l.name}
            role="tab"
            aria-selected={active.name === l.name}
            onClick={() => setActive(l)}
            className={cn(
              "inline-flex h-[30px] items-center rounded-full px-[13px] text-[12.5px] transition-colors",
              active.name === l.name ? "bg-[var(--k-a255255255008)] text-[var(--k-ffffff)]" : "text-[var(--k-8d899c)] hover:text-[var(--k-ffffff)]"
            )}
          >
            {l.name}
          </button>
        ))}
      </div>
      <div className="site-fade">
        <CodeBlock key={active.name} code={codeExamples[active.name]} language={active.lang} fileName={active.file} className="!my-0 !rounded-b-none pb-14" />
      </div>
    </div>
  )
}
