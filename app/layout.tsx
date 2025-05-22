import type React from "react"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/lib/language-context"

const inter = Inter({ subsets: ["latin", "arabic"] })

export const metadata = {
  title: "Discord Bot - بوت ديسكورد متكامل",
  description:
    "بوت ديسكورد متطور يجمع بين الحماية، الموسيقى، الألعاب، والمزيد من الميزات المتقدمة في بوت واحد سهل الاستخدام.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar">
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
