import './globals.css'
import Provider from '../redux/provider'

export const metadata = {
  title: 'Trading Dashboard Lite',
  description: 'Minimal Next.js trading dashboard'
}

export default function RootLayout ({ children }) {
  return (
    <html lang="en">
      <body>
        <Provider>
          {children}
        </Provider>
      </body>
    </html>
  )
}