import Navbar from '../components/Header'
import Footer from '../components/Footer'
import './globals.css'   


export const metadata = { 
  title: 'NextMastery',
  description: 'A Next.js app built with Tailwind CSS',
  icons: {
    icon: '../../favicon.ico'
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <title>NextMastery</title>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}