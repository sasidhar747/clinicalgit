import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import styles from "./layout.module.css";

export const metadata: Metadata = {
  title: "SmartClinic - Clinic Management System",
  description: "A beautifully designed modern clinic management system.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className={styles.appContainer}>
          <Sidebar />
          <main className={styles.mainContent}>
            <Header />
            <div className={`${styles.pageContainer} animate-fade-in`}>
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
