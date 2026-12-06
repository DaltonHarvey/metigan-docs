"use client"

import { useEffect, useRef, useState } from "react"
import { Copy, Check } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

// Importar CSS do highlight.js
import "highlight.js/styles/atom-one-light.css"

interface CodeBlockProps {
  code: string
  language: string
  className?: string
  showLineNumbers?: boolean
  fileName?: string
}

export function CodeBlock({ code, language, className, showLineNumbers = true, fileName }: CodeBlockProps) {
  const codeRef = useRef<HTMLElement>(null)
  const [copied, setCopied] = useState(false)
  const [isHighlighted, setIsHighlighted] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Garantir que só renderize diferenças após mount para evitar hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    // Carregar e aplicar highlighting apenas no cliente
    if (typeof window === "undefined" || !mounted) return

    const highlightCode = async () => {
      try {
        // Importar dinamicamente apenas no cliente
        const hljs = (await import("highlight.js")).default
        
        // Carregar linguagens dinamicamente (com cache para não recarregar)
        if (!isHighlighted) {
          const languages = await Promise.all([
            import("highlight.js/lib/languages/typescript"),
            import("highlight.js/lib/languages/javascript"),
            import("highlight.js/lib/languages/bash"),
            import("highlight.js/lib/languages/json"),
            import("highlight.js/lib/languages/xml"),
            import("highlight.js/lib/languages/css"),
            import("highlight.js/lib/languages/python"),
            import("highlight.js/lib/languages/php"),
            import("highlight.js/lib/languages/java"),
            import("highlight.js/lib/languages/go"),
          ])

          // Registrar linguagens apenas uma vez
          hljs.registerLanguage("typescript", languages[0].default)
          hljs.registerLanguage("javascript", languages[1].default)
          hljs.registerLanguage("bash", languages[2].default)
          hljs.registerLanguage("json", languages[3].default)
          hljs.registerLanguage("html", languages[4].default)
          hljs.registerLanguage("css", languages[5].default)
          hljs.registerLanguage("python", languages[6].default)
          hljs.registerLanguage("php", languages[7].default)
          hljs.registerLanguage("java", languages[8].default)
          hljs.registerLanguage("go", languages[9].default)
          
          setIsHighlighted(true)
        }

        // Sempre reaplicar highlighting quando code ou language mudarem
        if (codeRef.current) {
          // Remover highlight anterior antes de reaplicar
          delete codeRef.current.dataset.highlighted
          // Limpar classes de highlight anteriores
          codeRef.current.textContent = code
          hljs.highlightElement(codeRef.current)
        }
      } catch (error) {
        console.error("Error loading highlight.js:", error)
      }
    }

    highlightCode()
  }, [code, language, isHighlighted, mounted])

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      toast.success("Code copied to clipboard!")

      setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch (err) {
      toast.error("Failed to copy code")
      console.error("Failed to copy: ", err)
    }
  }

  // Dividir o código em linhas para numeração
  const codeLines = code.split("\n")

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
    .hljs { background: transparent !important; color: var(--k-a9a5b6) !important; }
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
          {fileName && (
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
          {copied ? (
            <div className="flex items-center">
              <Check className="h-3.5 w-3.5 text-[var(--k-7ee6be)]" />
              <span className="ml-1.5 text-[12px] text-[var(--k-7ee6be)]">Copied!</span>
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

      {/* Conteúdo do código com numeração de linha opcional */}
      <div className="relative overflow-auto">
        {showLineNumbers && (
          <div className="absolute left-0 top-0 bottom-0 z-10 flex select-none flex-col py-5 pl-4 pr-3 text-right">
            {codeLines.map((_, i) => (
              <div key={i} className="select-none font-mono text-[12px] leading-[1.85] text-[var(--k-4e4a5c)]">
                {i + 1}
              </div>
            ))}
          </div>
        )}
        <pre
          className={cn(
            "overflow-x-auto bg-transparent px-5 py-5 font-mono text-[13px] leading-[1.85]",
            showLineNumbers && "pl-[3.75rem]"
          )}
        >
          <code ref={codeRef} className={`language-${language}`}>
            {code}
          </code>
        </pre>
      </div>
    </div>
  )
}
