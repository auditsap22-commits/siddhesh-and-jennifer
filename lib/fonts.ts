import localFont from "next/font/local"

/**
 * Couple-name script from public/fonts/AnastasiaScript.ttf
 * (AnastasiaScript Regular.ttf is the same face).
 */
export const anastasiaScript = localFont({
  src: "../Font/AnastasiaScript.ttf",
  display: "swap",
  preload: true,
  variable: "--font-anastasia-script",
  weight: "400",
  style: "normal",
  adjustFontFallback: false,
})

// Google Fonts, stored in the repo (latin subset) so builds never depend on fonts.googleapis.com.

export const cinzel = localFont({
  src: "../Font/google/Cinzel.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-cinzel",
  adjustFontFallback: "Times New Roman",
})

export const cormorant = localFont({
  src: [
    { path: "../Font/google/CormorantGaramond.woff2", weight: "300 700", style: "normal" },
    { path: "../Font/google/CormorantGaramond-Italic.woff2", weight: "300 700", style: "italic" },
  ],
  display: "swap",
  adjustFontFallback: "Times New Roman",
})

export const inter = localFont({
  src: "../Font/google/Inter.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
})

export const greatVibes = localFont({
  src: "../Font/google/GreatVibes.woff2",
  weight: "400",
  display: "swap",
  variable: "--font-serif",
})

export const imperialScript = localFont({
  src: "../Font/google/ImperialScript.woff2",
  weight: "400",
  display: "swap",
  variable: "--font-imperial-script",
})
