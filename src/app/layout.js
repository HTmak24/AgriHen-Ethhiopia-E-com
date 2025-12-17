// app/layout.js
import './globals.css'
import { AuthProvider } from '../app/contexts/AuthContext'
import { CartProvider } from '../app/contexts/CartContext'

export const metadata = {
  title: 'AgriHen Ethiopia - E-commerce App',
  description: 'Farm-to-table Ethiopian agricultural products marketplace',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  )
}