import Hero from '@/components/Hero';
import Services from '@/components/Services';
import WhyChooseUs from '@/components/WhyChooseUs';
import Process from '@/components/Process';
import Team from '@/components/Team';
import Testimonials from '@/components/Testimonials';
import Pricing from '@/components/Pricing';
import Technology from '@/components/Technology';
import ContactBooking from '@/components/ContactBooking';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Services />
      <WhyChooseUs />
      <Process />
      <Team />
      <Testimonials />
      <Pricing />
      <Technology />
      <ContactBooking />
      <Footer />
    </main>
  );
}
