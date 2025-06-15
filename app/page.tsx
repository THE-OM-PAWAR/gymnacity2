'use client';

import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import MissionSection from '@/components/MissionSection';
import TrainingsSection from '@/components/TrainingsSection';
import MembershipSection from '@/components/MembershipSection';
import TempleSection from '@/components/TempleSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Header />
      <HeroSection />
      <MissionSection />
      <TrainingsSection />
      <MembershipSection />
      <TempleSection />
      <Footer />
    </main>
  );
}