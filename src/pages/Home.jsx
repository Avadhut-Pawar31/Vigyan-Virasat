import React from 'react';
import Hero from '../components/layout/Hero.jsx';
import Stats from '../components/layout/Stats.jsx';
import IKSSection from '../components/layout/IKSSection.jsx';
import Benefits from '../components/layout/Benefits.jsx';
import Eras from '../components/layout/Eras.jsx';
import DiscoveryTicker from '../components/layout/DiscoveryTicker.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <IKSSection />
      <Benefits />
      <Eras />
      <DiscoveryTicker />
    </>
  );
}
