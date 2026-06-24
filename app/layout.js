import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'CreativeStudio - Design Agency',
  description: 'We craft digital experiences that help brands stand out',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} dark:bg-gray-900 transition-colors duration-300`}>
        {children}
      </body>
    </html>
  )
}