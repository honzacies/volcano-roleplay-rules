import { Inter } from "next/font/google";
import "./globals.css";
import "../../public/css/page.css";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <title>Volcano RolePlay | Pravidla</title>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
