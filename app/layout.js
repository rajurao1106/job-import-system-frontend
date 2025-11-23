import '../app/globals.css';
import Nav from '@/components/Nav';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen">
        <Nav />
        <main className="flex-1 bg-gray-50 p-6">{children} </main>
      </body>
    </html>
  );
}
