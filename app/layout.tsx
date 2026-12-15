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

export const metadata: Metadata = {
  title: "会津ブランド館 極上チャーシュー | 楽天月間優良ショップ受賞の本格派",
  description:
    "楽天市場月間優良ショップ受賞！会津の老舗が作る極上チャーシュー。冷凍・レトルト2種類をご用意。職人の技が光る本格的な味をご家庭で。全国配送対応。",
  metadataBase: new URL("https://chasieu.aizu-syokubura.com"),
  alternates: {
    canonical: "https://chasieu.aizu-syokubura.com",
  },
  openGraph: {
    title: "会津ブランド館 極上チャーシュー | 楽天月間優良ショップ受賞",
    description:
      "楽天市場月間優良ショップ受賞！会津の老舗が作る極上チャーシュー。冷凍・レトルト2種類をご用意。職人の技が光る本格的な味をご家庭で。",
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
    title: "会津ブランド館 極上チャーシュー | 楽天月間優良ショップ受賞",
    description: "楽天市場月間優良ショップ受賞！会津の老舗が作る極上チャーシューをご家庭で。",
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
    "チャーシュー,会津ブランド館,楽天月間優良ショップ,冷凍チャーシュー,レトルトチャーシュー,福島県,会津若松,本格派,職人,ラーメン具材",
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
