
import { Outlet } from 'react-router'

import Navbar from './Navbar'
import ScrollManager from '../ui/ScrollManager'

export default function MainLayout() {
    return (
        <>
            <ScrollManager />
            <Navbar />

            <main className="min-h-screen">
                <Outlet />
            </main>
        </>
    )
}
