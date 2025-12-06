import './globals.css'

export const metadata = {
  title: 'AquaChopper - Your Personal Hydration Companion',
  description: 'Stay hydrated. Stay healthy. A cute reminder for smarter wellness.',
  keywords: 'hydration, water tracker, wellness, health, reminder',
  authors: [{ name: 'AquaChopper' }],
  themeColor: '#00C2D1',
  viewport: 'width=device-width, initial-scale=1'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
