import "./globals.css";
import Header from "../components/Header";

export const metadata = {
  title: "TinyLink",
  description: "Simple URL shortener"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100">
        <Header />
        <main className="max-w-4xl mx-auto px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
