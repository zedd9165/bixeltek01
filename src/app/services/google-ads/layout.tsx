import React, { ReactNode } from "react";
import { Header } from "@/components/navbar/Header";
import { Footer } from "@/sections/Footer";
import { Toaster } from "react-hot-toast";
import PageTransition from "@/components/PageLoader";
import TransitionProvider from "@/components/TransitionProvider";

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      
        <Header />
        <main className="min-h-screen bg-[#131313]">{children}</main>
        <Toaster position="bottom-center" reverseOrder={false} />
        <Footer />
    </>
  );
};

export default Layout;
