import { useLayoutEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { BagProvider } from '@/lib/bag';
import Approach from '@/pages/Approach';
import Bag from '@/pages/Bag';
import Care from '@/pages/Care';
import Collections from '@/pages/Collections';
import Contact from '@/pages/Contact';
import Home from '@/pages/Home';
import { Coloured, Diamonds, Edit, NewIn } from '@/pages/Listing';
import NotFound from '@/pages/NotFound';
import Privacy from '@/pages/Privacy';
import Product from '@/pages/Product';
import SizeGuide from '@/pages/SizeGuide';

const places = new Map<string, number>();

/** A new page starts at the top; "back" returns to where you were; changing a filter stays put. */
function useScroll() {
  const { key, pathname } = useLocation();
  const type = useNavigationType();
  useLayoutEffect(() => {
    if (type === 'POP') window.scrollTo(0, places.get(key) ?? 0);
    else window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);
  useLayoutEffect(() => {
    history.scrollRestoration = 'manual';
    const on = () => places.set(key, window.scrollY);
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [key]);
}

export default function App() {
  useScroll();
  return (
    <BagProvider>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/new-in" element={<NewIn />} />
        <Route path="/coloured-gemstones" element={<Coloured />} />
        <Route path="/lab-grown-diamonds" element={<Diamonds />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/collections/:edit" element={<Edit />} />
        <Route path="/our-approach" element={<Approach />} />
        <Route path="/product/:slug" element={<Product />} />
        <Route path="/bag" element={<Bag />} />
        <Route path="/care" element={<Care />} />
        <Route path="/size-guide" element={<SizeGuide />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BagProvider>
  );
}
