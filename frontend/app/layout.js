import './globals.css'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from '@/lib/auth'
import { ThemeProvider } from '@/lib/theme'

export const metadata = {
  title: 'Drinkie - Stay Hydrated',
  description: 'Your friendly water tracking companion',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-softWhite dark:bg-dark-bg transition-colors">
        <ThemeProvider>
          <AuthProvider>
            <main className="min-h-screen">
              {children}
            </main>
            <Toaster
              position="top-center"
              toastOptions={{
                duration: 3000,
                style: {
                  background: 'var(--toast-bg)',
                  color: 'var(--toast-text)',
                  border: '1px solid #00C2D1',
                  borderRadius: '20px',
                  boxShadow: '0 4px 20px 0 rgba(0, 194, 209, 0.1)',
                },
                success: {
                  iconTheme: {
                    primary: '#00C2D1',
                    secondary: '#FAFFFF',
                  },
                },
                error: {
                  iconTheme: {
                    primary: '#FF8FA3',
                    secondary: '#FAFFFF',
                  },
                },
              }}
            />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}