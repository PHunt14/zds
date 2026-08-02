import './styles/globals.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export const metadata = {
  title: 'Zion Digital Services | Web Design & Development',
  description:
    'Custom websites, booking platforms, and SaaS solutions. Professional web design and development services built with modern frameworks and cloud infrastructure.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
