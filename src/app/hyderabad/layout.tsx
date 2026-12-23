import React, { ReactNode } from 'react';
import { Footer } from '@/sections/Footer';
import { Header } from '@/components/navbar/Header';
import { Toaster } from 'react-hot-toast';
import PageTransition from "@/components/PageLoader";
import TransitionProvider from "@/components/TransitionProvider";
import SmoothScrollProvider from '@/components/SmoothScroll';
interface LayoutProps {
    children: ReactNode;
}


const Layout: React.FC<LayoutProps> = ({ children }) => {

    
    return (
        <>
                <Header />
                <SmoothScrollProvider>
                <main className="min-h-screen bg-black">{children}</main>
                </SmoothScrollProvider>
                <Toaster
                    position="bottom-center"
                    reverseOrder={false}
                />
                <Footer />
        </>
    );
};

export default Layout;
