import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer";
import RegisterModal from "../modals/RegisterModal";
import LoginModal from "../modals/LoginModal";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Airbnb clone",
  description: "Airbnb clone",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} antialiased`}>
        <Navbar />
        <div className="mt-18 lg:mt-24 px-4 md:px-20 py-2">{children}</div>
        <RegisterModal />
        <LoginModal />
        {/* <Footer /> */}
      </body>
    </html>
  );
}
