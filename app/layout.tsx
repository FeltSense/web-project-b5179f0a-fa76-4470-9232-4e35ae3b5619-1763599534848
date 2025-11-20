import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'FitForce Gym - Transform Your Body & Mind',
  description: 'Premium fitness training and wellness programs designed to help you achieve your fitness goals with expert trainers and state-of-the-art equipment.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
