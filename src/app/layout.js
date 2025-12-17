import Sidebar from "@/components/sidebar/Sidebar";
import "./globals.css";
import Topbar from "@/components/topbar/Topbar";


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-500">
        <div className="flex min-h-screen">
          <Sidebar />
          <div className="flex-1">
            <Topbar />
            <main>{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
