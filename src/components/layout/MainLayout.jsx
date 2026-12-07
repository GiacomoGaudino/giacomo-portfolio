
import { Outlet } from 'react-router'

import Navbar from './Navbar'
import ScrollManager from '../ui/ScrollManager'
import BackToTop from '../ui/BackToTop'

export default function MainLayout() {
    return (
        <>
            <ScrollManager />
            <Navbar />

            <main className="min-h-screen">
                <Outlet />
            </main>

            <BackToTop />
        </>
    )
}
