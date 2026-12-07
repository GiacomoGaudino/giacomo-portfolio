
import { Outlet } from 'react-router'

import Navbar from './Navbar'
import Footer from './Footer'
import PageTransition from './PageTransition'

import ScrollManager from '../ui/ScrollManager'
import BackToTop from '../ui/BackToTop'
import WhatsAppButton from '../ui/WhatsAppButton'

import AnimationRefresh from '../../animations/AnimationRefresh'

export default function MainLayout() {
    return (
        <>
            <ScrollManager />
            <AnimationRefresh />

            <Navbar />

            <main className="min-h-screen">
                <PageTransition>
                    <Outlet />
                </PageTransition>
            </main>

            <Footer />

            <WhatsAppButton />
            <BackToTop />
        </>
    )
}
