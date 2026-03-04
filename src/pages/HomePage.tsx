import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import What from '../components/What';
import Swipe from '../components/Swipe';
import Projects from '../components/Projects';
import Footer from '../components/Footer';
import Seo from '../components/Seo';

export default function HomePage() {
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Mweya Green Energy',
      url: 'https://mweya.vercel.app',
      sameAs: [
        'https://www.facebook.com/MweyaGreenEnergyLtd/',
        'https://www.linkedin.com/company/mweya-green-energy-ltd',
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Mweya Green Energy',
      url: 'https://mweya.vercel.app',
    },
  ];

  return (
    <>
      <Seo
        title="Renewable Energy & Climate Finance"
        description="Mweya Green Energy delivers renewable energy access, clean cooking, productive-use support, and credible climate-finance programmes across Africa."
        path="/"
        jsonLd={jsonLd}
      />
      <Hero />
      <About />
      <What />
      <Swipe />
      <Projects />
      <Footer />
    </>
  );
}
