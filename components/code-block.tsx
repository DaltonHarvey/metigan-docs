"use client"

import { useState } from "react"
import { Copy, Check } from "lucide-react"
import hljs from "highlight.js/lib/core"
import typescript from "highlight.js/lib/languages/typescript"
import javascript from "highlight.js/lib/languages/javascript"
import bash from "highlight.js/lib/languages/bash"
import json from "highlight.js/lib/languages/json"
import xml from "highlight.js/lib/languages/xml"
import css from "highlight.js/lib/languages/css"
import python from "highlight.js/lib/languages/python"
import php from "highlight.js/lib/languages/php"
import java from "highlight.js/lib/languages/java"
import go from "highlight.js/lib/languages/go"
import { cn } from "@/lib/utils"

hljs.registerLanguage("typescript", typescript)
hljs.registerLanguage("javascript", javascript)
hljs.registerLanguage("bash", bash)
hljs.registerLanguage("json", json)
hljs.registerLanguage("html", xml)
hljs.registerLanguage("css", css)
hljs.registerLanguage("python", python)
hljs.registerLanguage("php", php)
hljs.registerLanguage("java", java)
hljs.registerLanguage("go", go)

interface CodeBlockProps {
  code: string
  language: string
  className?: string
  showLineNumbers?: boolean
  fileName?: string
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

// Highlighted HTML split into one string per line. A token that spans lines
// (a block comment, a template string) is closed at each line end and opened
// again on the next line, so every line stands on its own.
function highlightLines(code: string, language: string): string[] {
  const html = hljs.getLanguage(language)
    ? hljs.highlight(code, { language, ignoreIllegals: true }).value
    : escapeHtml(code)
  const lines: string[] = []
  const open: string[] = []
  let line = ""
  for (const part of html.split(/(<span[^>]*>|<\/span>|\n)/)) {
    if (!part) continue
    if (part === "\n") {
      lines.push(line + "</span>".repeat(open.length))
      line = open.join("")
    } else if (part.startsWith("<span")) {
      open.push(part)
      line += part
    } else if (part === "</span>") {
      open.pop()
      line += part
    } else {
      line += part
    }
  }
  lines.push(line + "</span>".repeat(open.length))
  return lines
}

// Colours and line numbers are worked out while rendering, on the server too,
// so code arrives coloured. Long lines wrap inside the window instead of
// scrolling, and each number sits on the first row of its line.
export function CodeBlock({ code, language, className, showLineNumbers = true, fileName }: CodeBlockProps) {
  const [copied, setCopied] = useState<"idle" | "copied" | "failed">("idle")
  const lines = highlightLines(code, language)

  const copyToClipboard = async () => {
    try {
      try {
        await navigator.clipboard.writeText(code)
      } catch {
        // Where the Clipboard API is refused (embedded browsers, http pages),
        // fall back to a hidden textarea and the copy command.
        const area = document.createElement("textarea")
        area.value = code
        area.setAttribute("readonly", "")
        area.style.cssText = "position:fixed;opacity:0;pointer-events:none"
        document.body.appendChild(area)
        area.select()
        const ok = document.execCommand("copy")
        area.remove()
        if (!ok) throw new Error("copy command refused")
      }
      // The button itself says it worked; no toast.
      setCopied("copied")
    } catch (err) {
      setCopied("failed")
      console.error("Failed to copy: ", err)
    }
    setTimeout(() => setCopied("idle"), 2000)
  }


  // Determinar o rótulo da linguagem para exibição
  const languageLabels: Record<string, string> = {
    typescript: "TypeScript",
    javascript: "JavaScript",
    bash: "Terminal",
    json: "JSON",
    html: "HTML",
    css: "CSS",
  }

  const displayLanguage = languageLabels[language] || language.charAt(0).toUpperCase() + language.slice(1)

  // The landing's code colours (metigan.io code window): soft grey text,
  // violet keywords, green strings, dim line numbers. Tokens, so light mode
  // (device in light) gets the landing's light values.
  const codeStyles = `
    .hljs-keyword, .hljs-selector-tag, .hljs-built_in, .hljs-operator { color: var(--k-cdb8ff); }
    .hljs-string, .hljs-template-string, .hljs-regexp { color: var(--k-9ee6c4); }
    .hljs-title.function_, .hljs-function, .hljs-title, .hljs-class .hljs-title { color: var(--k-ece6ff); }
    .hljs-attr, .hljs-name, .hljs-tag, .hljs-section, .hljs-property { color: var(--k-c9c5d6); }
    .hljs-literal, .hljs-number, .hljs-variable, .hljs-template-variable, .hljs-selector-class, .hljs-selector-id { color: var(--k-d2c0ff); }
    .hljs-comment, .hljs-quote, .hljs-meta { color: var(--k-6f6a80); font-style: normal; }
    .hljs-punctuation { color: var(--k-a9a5b6); }
    .hljs-deletion { background-color: var(--k-a248113113012); color: var(--k-fca5a5); }
    .hljs-addition { background-color: var(--k-a52211153012); color: var(--k-7ee6be); }
  `

  return (
    <div className={cn("not-prose my-5 overflow-hidden rounded-[16px] bg-[var(--k-0b0a10)] shadow-[inset_0_0_0_1px_var(--k-a255255255007)]", className)}>
      {/* Estilos personalizados */}
      <style dangerouslySetInnerHTML={{ __html: codeStyles }} />

      {/* Cabeçalho do bloco de código */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--k-a255255255006)] px-3 py-2.5">
        <div className="flex items-center space-x-2">
          {fileName && fileName !== displayLanguage && (
            <span className="mr-1 flex items-center pl-1 font-mono text-[12px] text-[var(--k-8d899c)]">
              <svg className="w-3.5 h-3.5 mr-1" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M13 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V9L13 2Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M13 2V9H20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {fileName}
            </span>
          )}
          <span className="inline-flex h-[26px] items-center rounded-full bg-[var(--k-a255255255006)] px-3 text-[12px] font-medium text-[var(--k-d6d3e0)]">
            {displayLanguage}
          </span>
        </div>
        <button
          onClick={copyToClipboard}
          className="group inline-flex h-[26px] items-center rounded-full px-2.5 transition-colors hover:bg-[var(--k-a255255255006)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--k-8b5cf6)]"
          aria-label="Copy code"
        >
          {copied === "copied" ? (
            <div className="flex items-center" role="status">
              <Check className="h-3.5 w-3.5 text-[var(--k-7ee6be)]" />
              <span className="ml-1.5 text-[12px] text-[var(--k-7ee6be)]">Copied</span>
            </div>
          ) : copied === "failed" ? (
            <div className="flex items-center" role="status">
              <span className="text-[12px] text-[var(--k-fca5a5)]">Couldn&apos;t copy</span>
            </div>
          ) : (
            <div className="flex items-center">
              <Copy className="h-3.5 w-3.5 text-[var(--k-8d899c)] group-hover:text-[var(--k-ffffff)]" />
              <span className="ml-1.5 text-[12px] text-[var(--k-8d899c)] group-hover:text-[var(--k-ffffff)]">
                Copy
              </span>
            </div>
          )}
        </button>
      </div>

      {/* Code: one row per line, the number beside it, long lines wrap */}
      <pre className="!m-0 bg-transparent !px-0 py-5 font-mono text-[13px] leading-[1.85] text-[var(--k-a9a5b6)]">
        <code className={`language-${language} grid grid-cols-[auto_1fr]`}>
          {lines.map((html, i) => (
            <div key={i} className="contents">
              {showLineNumbers ? (
                <span aria-hidden className="select-none pl-4 pr-4 text-right text-[12px] leading-[calc(13px*1.85)] text-[var(--k-4e4a5c)]">
                  {i + 1}
                </span>
              ) : (
                <span className="pl-5" />
              )}
              <span
                className="whitespace-pre-wrap break-words pl-[2ch] pr-5 -indent-[2ch]"
                dangerouslySetInnerHTML={{ __html: html || "\u200b" }}
              />
            </div>
          ))}
        </code>
      </pre>
    </div>
  )
}
