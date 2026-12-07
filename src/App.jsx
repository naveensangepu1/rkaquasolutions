import { useCallback, useState } from 'react';
import FloatingActions from './components/layout/FloatingActions.jsx';
import Footer from './components/layout/Footer.jsx';
import Navbar from './components/layout/Navbar.jsx';
import TopBar from './components/layout/TopBar.jsx';
import ProductModal from './components/product/ProductModal.jsx';
import BrandStrip from './components/sections/BrandStrip.jsx';
import ColourRange from './components/sections/ColourRange.jsx';
import Contact from './components/sections/Contact.jsx';
import Faq from './components/sections/Faq.jsx';
import Hero from './components/sections/Hero.jsx';
import Inside from './components/sections/Inside.jsx';
import Process from './components/sections/Process.jsx';
import Products from './components/sections/Products.jsx';
import Reviews from './components/sections/Reviews.jsx';
import Solutions from './components/sections/Solutions.jsx';
import SpareParts from './components/sections/SpareParts.jsx';
import WhyUs from './components/sections/WhyUs.jsx';
import Work from './components/sections/Work.jsx';
import { scrollToId } from './lib/utils.js';

export default function App() {
  // { product, variantId, key } while the product dialog is open
  const [selection, setSelection] = useState(null);
  // { id, topic?, productId?, variantId? }: a fresh object pre-fills the contact form.
  const [enquiry, setEnquiry] = useState(null);

  const openProduct = useCallback((product, variantId) => {
    setSelection({ product, variantId, key: Date.now() });
  }, []);

  const closeProduct = useCallback(() => setSelection(null), []);

  const startEnquiry = useCallback((details = {}) => {
    setSelection(null);
    setEnquiry({ ...details, id: Date.now() });
    // Wait a frame so the dialog has closed and page scrolling is unlocked.
    requestAnimationFrame(() => scrollToId('contact'));
  }, []);

  const enquireAboutProduct = useCallback(
    (details) => startEnquiry({ topic: 'buy', ...details }),
    [startEnquiry],
  );

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <TopBar />
      <Navbar />

      <main id="main">
        <Hero onSelect={openProduct} />
        <BrandStrip />
        <Products onSelect={openProduct} onEnquire={startEnquiry} />
        <ColourRange onSelect={openProduct} />
        <Inside onEnquire={startEnquiry} />
        <WhyUs />
        <Solutions onEnquire={startEnquiry} />
        <Work onEnquire={startEnquiry} />
        <Process />
        <SpareParts />
        <Reviews />
        <Faq />
        <Contact enquiry={enquiry} />
      </main>

      <Footer onProductSelect={openProduct} onEnquire={startEnquiry} />
      <FloatingActions />

      <ProductModal selection={selection} onClose={closeProduct} onEnquire={enquireAboutProduct} />
    </>
  );
}
