import './globals.css'

export const metadata = {
  title: 'Kelo Quest Readers',
  description: 'Where Reading Becomes an Adventure!',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
