import { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingButtons from "./FloatingButtons";
import PageMetadata from "../PageMetadata";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  return (
    <div className="min-h-screen flex flex-col">
      <PageMetadata />
      <Navbar />
      <main className={`flex-1${isHomePage ? "" : " pm-page-offset"}`}>{children}</main>
      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default Layout;
