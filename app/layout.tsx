export const metadata = { title: "Panasonic Battery – TT Sales Learning", description: "Sales portal for TT channel" };
import "./globals.css";
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body className="min-h-screen bg-white">{children}</body>
    </html>
  );
}
