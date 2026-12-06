"use client"

import { useEffect, useRef, useState } from "react"
import { Copy, Check } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import { useTheme } from "next-themes"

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
  const { theme } = useTheme()
  const isDark = theme === "dark"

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

  // Estilos personalizados para o tema escuro - estilo Resend
  // The landing's code colours (metigan.io code window): soft grey text,
  // violet keywords, green strings, dim line numbers.
  const darkCustomStyles = `
    .dark .hljs { background: transparent !important; color: #a9a5b6 !important; }
    .dark .hljs-keyword, .dark .hljs-selector-tag, .dark .hljs-built_in, .dark .hljs-operator { color: #cdb8ff; }
    .dark .hljs-string, .dark .hljs-template-string, .dark .hljs-regexp { color: #9ee6c4; }
    .dark .hljs-title.function_, .dark .hljs-function, .dark .hljs-title, .dark .hljs-class .hljs-title { color: #ece6ff; }
    .dark .hljs-attr, .dark .hljs-name, .dark .hljs-tag, .dark .hljs-section, .dark .hljs-property { color: #c9c5d6; }
    .dark .hljs-literal, .dark .hljs-number, .dark .hljs-variable, .dark .hljs-template-variable, .dark .hljs-selector-class, .dark .hljs-selector-id { color: #d2c0ff; }
    .dark .hljs-comment, .dark .hljs-quote, .dark .hljs-meta { color: #6f6a80; font-style: normal; }
    .dark .hljs-punctuation { color: #a9a5b6; }
    .dark .hljs-deletion { background-color: rgba(248,113,113,.12); color: #fca5a5; }
    .dark .hljs-addition { background-color: rgba(52,211,153,.12); color: #7ee6be; }
  `

  // Estilos personalizados para o tema claro - estilo moderno
  const lightCustomStyles = `
    .hljs {
      background: transparent !important;
      color: #24292f !important;
    }
    .hljs-keyword,
    .hljs-selector-tag,
    .hljs-built_in {
      color: #cf222e;
      font-weight: 600;
    }
    .hljs-string,
    .hljs-template-string {
      color: #0a3069;
    }
    .hljs-title.function_,
    .hljs-function {
      color: #8250df;
      font-weight: 600;
    }
    .hljs-attr,
    .hljs-name,
    .hljs-tag {
      color: #1168e3;
    }
    .hljs-selector-class,
    .hljs-selector-id {
      color: #953800;
    }
    .hljs-comment,
    .hljs-quote {
      color: #656d76;
      font-style: italic;
    }
    .hljs-variable,
    .hljs-template-variable {
      color: #953800;
    }
    .hljs-literal,
    .hljs-number {
      color: #0550ae;
      font-weight: 500;
    }
    .hljs-title,
    .hljs-class .hljs-title {
      color: #8250df;
      font-weight: 600;
    }
    .hljs-section,
    .hljs-property {
      color: #1168e3;
    }
    .hljs-punctuation {
      color: #24292f;
    }
    .hljs-operator {
      color: #cf222e;
    }
    .hljs-regexp {
      color: #1168e3;
    }
    .hljs-meta {
      color: #656d76;
    }
    .hljs-deletion {
      background-color: #ffebe9;
      color: #82071e;
    }
    .hljs-addition {
      background-color: #dafbe1;
      color: #1a7f37;
    }
  `

  return (
    <div className={cn("not-prose my-5 overflow-hidden rounded-[16px] bg-[#0b0a10] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07)]", className)}>
      {/* Estilos personalizados */}
      <style dangerouslySetInnerHTML={{ __html: mounted && isDark ? darkCustomStyles : lightCustomStyles }} />

      {/* Cabeçalho do bloco de código */}
      <div className="flex items-center justify-between gap-3 border-b border-[rgba(255,255,255,0.06)] px-3 py-2.5">
        <div className="flex items-center space-x-2">
          {fileName && (
            <span className="mr-1 flex items-center pl-1 font-mono text-[12px] text-[#8d899c]">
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
          <span className="inline-flex h-[26px] items-center rounded-full bg-[rgba(255,255,255,0.06)] px-3 text-[12px] font-medium text-[#d6d3e0]">
            {displayLanguage}
          </span>
        </div>
        <button
          onClick={copyToClipboard}
          className="group inline-flex h-[26px] items-center rounded-full px-2.5 transition-colors hover:bg-[rgba(255,255,255,0.06)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6]"
          aria-label="Copy code"
        >
          {copied ? (
            <div className="flex items-center">
              <Check className="h-3.5 w-3.5 text-[#7ee6be]" />
              <span className="ml-1.5 text-[12px] text-[#7ee6be]">Copied!</span>
            </div>
          ) : (
            <div className="flex items-center">
              <Copy className="h-3.5 w-3.5 text-[#8d899c] group-hover:text-white" />
              <span className="ml-1.5 text-[12px] text-[#8d899c] group-hover:text-white">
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
              <div key={i} className="select-none font-mono text-[12px] leading-[1.85] text-[#4e4a5c]">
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
