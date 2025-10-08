import Link from 'next/link'
import './globals.css'
import type { ReactNode } from 'react'


export const metadata = {
  title: 'Wildlife Safety',
  description: 'Protecting Wildlife, Preserving Nature',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="text-white">
        <header className="fixed top-0 left-0 right-0 z-10 bg-black bg-opacity-50 py-4">
          <nav className="flex justify-center gap-8 text-lg font-semibold text-white">
            <Link href="/" className="hover:text-yellow-300">Home</Link>
            <Link href="/about" className="hover:text-yellow-300">About</Link>
            <Link href="/contact" className="hover:text-yellow-300">Contact</Link>
          </nav>
        </header>
        <main className="pt-20">{children}</main>
      </body>
    </html>
  )
}
