import './globals.css'

export const metadata = {
  title: 'Clothing Business Analytics',
  description: 'Business Analytics System for Clothing Store',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}

