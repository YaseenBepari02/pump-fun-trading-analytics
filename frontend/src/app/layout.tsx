import './globals.css'

export const metadata = {
  title: 'Crypto Trading Analytics Dashboard',
  description: 'Real-time cryptocurrency trading analytics with RSI indicators',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}