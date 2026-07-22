import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { PageWrapper } from "@/components/page-wrapper"
import { ThemeProvider } from "@/components/theme-provider"

// Changed from Geist to Poppins font
const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "EduGuide CI - Votre avenir commence par le bon choix",
  description:
    "EduGuide CI accompagne les élèves, étudiants, parents et professionnels dans la recherche des meilleures écoles, universités et formations en Côte d'Ivoire.",
  icons: {
    icon: [
      {
        url: "/assets/images/logo.svg",
        type: "image/svg+xml",
      },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${poppins.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <PageWrapper>{children}</PageWrapper>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
