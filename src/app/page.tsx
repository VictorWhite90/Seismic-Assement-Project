import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import PopularStores from '@/components/PopularStores';
import HowItWorks from '@/components/HowItWorks';
import PlatformHighlights from '@/components/Platformhighlights';
import BuiltForSection from '@/components/Builtforsectionprecise';
import WhyChooseUs from '@/components/WhyChooseUs';
import FAQSection from '@/components/Faq';
import StartShippingSection from '@/components/Startshippingsection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <main className="min-h-screen bg-white w-full overflow-x-hidden">
        <Hero />
        <PopularStores />
        <section id="how-it-works">
          <HowItWorks />
        </section>
        <section id="features">
          <PlatformHighlights />
        </section>
        <BuiltForSection />
        <WhyChooseUs />
        <section id="faqs">
          <FAQSection />
        </section>
        <section id="get-started">
          <StartShippingSection />
        </section>
        <section id="support">
          <Footer />
        </section>
      </main>
    </div>
  );
}
