import React from 'react';
import News from '../components/News';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import PageShell from '../components/PageShell';
import Seo from '../components/Seo';

export default function NewsPage() {
  return (
    <PageShell>
      <Seo
        title="Insights"
        description="Read Mweya Green Energy insights: project highlights, climate learnings, and partner updates — shaped by real work on the ground."
        path="/news"
      />
      <PageHero
        title="Insights"
        subtitle="Project highlights, climate learnings, and partner updates — shaped by real work on the ground."
      />
      <News />
      <Footer />
    </PageShell>
  );
}
