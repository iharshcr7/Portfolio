import { Outlet } from 'react-router'
import { Toaster } from 'react-hot-toast'
import Navbar from './Navbar'
import Footer from './Footer'
import BackToTop from '@/components/ui/BackToTop'
import { useLenis } from '@/hooks/useLenis'

export default function Layout() {
  useLenis()

  return (
    <>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
      <BackToTop />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#17142B',
            color: '#F4F1FF',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '12px',
            fontSize: '14px',
          },
          success: {
            iconTheme: { primary: '#6EE7B7', secondary: '#17142B' },
          },
          error: {
            iconTheme: { primary: '#FB7185', secondary: '#17142B' },
          },
        }}
      />
    </>
  )
}
