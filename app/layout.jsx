import "./globals.css";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import { Lato } from "next/font/google";

const lato = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-lato",
});

export const metadata = {
  title: "Kogi State Information Technology and Communication Agency",
  description:
    "KICTDA is a government agency responsible for promoting and developing information technology and communication in Kogi State, Nigeria.",

  icons: {
    icon: "/images/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${lato.variable} min-h-full flex flex-col lato-regular`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}