import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/lib/language-context"

const inter = Inter({ subsets: ["latin", "arabic"] })

export const metadata: Metadata = {
  title: "CBot | بوت ديسكورد متكامل",
  description:
    "اكتشف أدوات CBot لإدارة مجتمع Discord، بما فيها الحماية والدعم والموسيقى والألعاب.",
  applicationName: "CBot",
  keywords: ["CBot", "بوت ديسكورد", "Discord bot", "إدارة المجتمعات"],
  openGraph: {
    type: "website",
    locale: "ar_JO",
    alternateLocale: "en_US",
    siteName: "CBot",
    title: "CBot | بوت ديسكورد متكامل",
    description:
      "أدوات CBot للحماية والدعم والموسيقى والألعاب ضمن تجربة واحدة لإدارة مجتمع Discord.",
  },
  twitter: {
    card: "summary",
    title: "CBot | بوت ديسكورد متكامل",
    description:
      "أدوات CBot للحماية والدعم والموسيقى والألعاب ضمن تجربة واحدة لإدارة مجتمع Discord.",
  },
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
