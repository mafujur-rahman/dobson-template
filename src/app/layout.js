import Sidebar from "@/components/sidebar/Sidebar";
import "./globals.css";
import Topbar from "@/components/topbar/Topbar";
import Footer from "@/components/shared/Footer";


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <Sidebar />

          {/* Main Content Area */}
          <div className="flex flex-col flex-1">
            <Topbar />

            {/* Page Content */}
            <main className="flex-1">
              {children}
            </main>

            {/* Global Footer */}
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
