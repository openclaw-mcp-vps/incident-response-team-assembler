import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Incident Response Team Assembler',
  description: 'Auto-assemble incident response teams by expertise. Pages the right people instantly.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="51c548cb-7469-4150-ad60-cc8b81890502"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
