import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import MenuSection from '@/components/MenuSection';
import Schedule from '@/components/Schedule';
import DeliveryApps from '@/components/DeliveryApps';
import Location from '@/components/Location';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <MenuSection />
      <Schedule />
      <DeliveryApps />
      <Location />
      <Footer />
    </main>
  );
}
