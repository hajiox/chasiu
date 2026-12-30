import type React from "react"
import type { Metadata } from "next"
import { Noto_Sans_JP } from "next/font/google"
import "./globals.css"
import Script from "next/script"

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans",
  display: "swap",
})

const title = "会津ブランド館のチャーシュー｜2027年出荷分から国産豚バラ肉を使用"
const description =
  "2027年出荷分から、会津ブランド館のチャーシューはすべて国産豚バラ肉を使用します。冷凍・レトルト全5種類の容量と2027年出荷分の改定後価格をご案内します。実際の販売価格と送料は各ショップの購入画面でご確認ください。"

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://chasieu.aizu-syokubura.com"),
  alternates: {
    canonical: "https://chasieu.aizu-syokubura.com",
  },
  openGraph: {
    title,
    description,
    url: "https://chasieu.aizu-syokubura.com",
    images: [
      {
        url: "/ogp-image-new.jpg",
        width: 1217,
        height: 647,
        alt: "会津ブランド館の極上チャーシュー - 箸で持ち上げられた美味しそうなチャーシュー",
        type: "image/jpeg",
      },
    ],
    locale: "ja_JP",
    type: "website",
    siteName: "会津ブランド館",
  },
  twitter: {
    card: "summary_large_image",
    site: "@Aizu_Brand_Kan",
    creator: "@Aizu_Brand_Kan",
    title,
    description,
    images: [
      {
        url: "/ogp-image-new.jpg",
        alt: "会津ブランド館の極上チャーシュー",
        width: 1217,
        height: 647,
      },
    ],
  },
  keywords:
    "チャーシュー,国産豚バラ肉,会津ブランド館,楽天月間優良ショップ,冷凍チャーシュー,レトルトチャーシュー,福島県,会津若松,本格派,職人,ラーメン具材",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja" className={notoSansJP.variable}>
      <head>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-QF0C5C17LW" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-QF0C5C17LW');
          `}
        </Script>
      </head>
      <body>{children}<script src="/official-shop.js" defer /></body>
    </html>
  )
}
