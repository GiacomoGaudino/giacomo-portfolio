
import { Outlet } from 'react-router'

import Navbar from './Navbar'
import Footer from './Footer'

import ScrollManager from '../ui/ScrollManager'
import BackToTop from '../ui/BackToTop'
import WhatsAppButton from '../ui/WhatsAppButton'

export default function MainLayout() {
    return (
        <>
            <ScrollManager />

            <Navbar />

            <main className="min-h-screen">
                <Outlet />
            </main>

            <Footer />

            <WhatsAppButton />
            <BackToTop />
        </>
    )
}
