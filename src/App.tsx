import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/ui/ScrollToTop';
import CommandPalette from '@/components/ui/CommandPalette';
import { useCommandPalette } from '@/hooks';
import HomePage from '@/pages/HomePage';

export default function App() {
  const { isOpen: isPaletteOpen, open: openPalette, close: closePalette } = useCommandPalette();

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar onOpenPalette={openPalette} />
      <CommandPalette isOpen={isPaletteOpen} onClose={closePalette} />
      <HomePage />
      <Footer />
      <ScrollToTop />
    </>
  );
}
