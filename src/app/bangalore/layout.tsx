


import React, { ReactNode } from 'react';
import { Header } from '@/components/navbar/Header';
import {Footer} from '@/sections/Footer';

interface LayoutProps {
  children: ReactNode;
}


const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <Header />
      <main className="min-h-screen overflow-hidden bg-white">{children}</main>
      <Footer />
    </>
  );
};

export default Layout;
