import React from 'react';
import styled from 'styled-components';
import Swipe from '../components/Swipe';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import PageShell from '../components/PageShell';
import Seo from '../components/Seo';

const Section = styled.section`
  padding: 8% 5% 8% 5%;
  background: #ffffff;

  @media (min-width: 768px) {
    padding: 6% 8% 6% 8%;
  }

  @media (min-width: 1200px) {
    padding: 4% 8% 4% 8%;
  }

  .grid {
    display: grid;
    gap: 16px;
    max-width: 1100px;
  }

  ul {
    margin: 0;
    padding-left: 18px;
    display: grid;
    gap: 8px;
    color: rgba(0, 0, 0, 0.66);
    font-family: ${(props) => props.theme.fam.regular};
    line-height: 22px;
  }

  h2 {
    margin: 0;
    font-family: ${(props) => props.theme.fam.bla};
    color: #2e1910;
    font-size: 22px;

    @media (min-width: 1200px) {
      font-size: 30px;
    }
  }

  p {
    margin: 0;
    font-family: ${(props) => props.theme.fam.regular};
    color: rgba(0, 0, 0, 0.66);
    line-height: 22px;

    @media (min-width: 1200px) {
      font-size: 14px;
      line-height: 26px;
    }
  }

  .container {
    max-width: 1150px;
    margin: 0 auto;
    display: grid;
    gap: 18px;
  }

  .cardGrid {
    display: grid;
    gap: 14px;

    @media (min-width: 768px) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  .card {
    border: 1px solid rgba(46, 25, 16, 0.12);
    border-radius: 12px;
    background: #ffffff;
    padding: 16px;
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.06);
    display: grid;
    gap: 10px;
  }

  .card h3 {
    margin: 0;
    font-family: ${(props) => props.theme.fam.bold};
    color: #2e1910;
    font-size: 16px;
  }

  .band {
    width: 100%;
    border-radius: 0;
    overflow: visible;
    box-shadow: none;
    border: none;
  }

  .band img {
    width: 100%;
    display: block;
    object-fit: contain;
    height: auto;
    max-height: 420px;
    background: transparent;
  }
`;

export default function ServicesPage() {
  return (
    <PageShell>
      <Seo
        title="Services"
        description="Explore Mweya Green Energy services: solar mini-grids, island electrification, clean cooking, productive-use enablement, and climate finance & carbon programme support."
        path="/services"
      />
      <PageHero
        title="Our Services"
        subtitle="Energy access, clean cooking, productive use, and climate-finance delivery — designed for real-world operations and measurable outcomes."
      />
      <Section>
        <div className="container">
          <div className="grid">
            <h2>Overview</h2>
            <p>
              Mweya Green Energy works at the intersection of clean energy delivery and climate action. We design
              services that help rural communities, businesses, and institutions access reliable power, reduce
              reliance on biomass, and build programmes that can be monitored and reported with integrity.
            </p>
          </div>
          <div className="band">
            <img src="/images/s1.png" alt="Solar and clean energy services" />
          </div>
        </div>
      </Section>

      <Section>
        <div className="container">
          <div className="grid">
            <h2>Service pillars</h2>
            <p>
              Our services are structured so partners can move from planning to delivery, while keeping costs,
              governance, and reporting practical.
            </p>
          </div>

          <div className="cardGrid">
            <div className="card">
              <h3>Solar mini-grids & energy access</h3>
              <p>
                Development support for localised solar PV systems serving off-grid and under-served households,
                micro-enterprises, and public services.
              </p>
              <ul>
                <li>Community energy needs assessment</li>
                <li>Demand estimation and productive-use planning</li>
                <li>Operational routines and local capacity building</li>
              </ul>
            </div>

            <div className="card">
              <h3>Island electrification for fishing communities</h3>
              <p>
                Solar solutions for remote islands and lakeshore settlements where diesel generators and kerosene
                lighting are expensive and polluting.
              </p>
              <ul>
                <li>Load planning for cold-chain and trade</li>
                <li>Safety and reliability for night-time operations</li>
                <li>Local operator training and maintenance planning</li>
              </ul>
            </div>

            <div className="card">
              <h3>Clean cooking & biomass reduction</h3>
              <p>
                Program design and distribution support for energy-efficient cooking technologies that reduce wood
                and charcoal demand and protect forest ecosystems.
              </p>
              <ul>
                <li>Improved cookstove programmes</li>
                <li>Behaviour adoption support</li>
                <li>Monitoring routines aligned to field realities</li>
              </ul>
            </div>

            <div className="card">
              <h3>Productive use of energy</h3>
              <p>
                Support for income-generating applications that make energy infrastructure economically sustainable
                and locally valuable.
              </p>
              <ul>
                <li>Refrigeration and cold storage</li>
                <li>Welding, milling, salons, and charging hubs</li>
                <li>Business enablement and operational planning</li>
              </ul>
            </div>

            <div className="card">
              <h3>Climate finance & carbon project development</h3>
              <p>
                Where appropriate, we support the design of high-integrity carbon and climate programmes that can
                mobilise funding for community priorities.
              </p>
              <ul>
                <li>Baseline and boundary definitions</li>
                <li>Monitoring, reporting and verification (MRV) routines</li>
                <li>Transparent reporting to reduce greenwashing risk</li>
              </ul>
            </div>

            <div className="card">
              <h3>Advisory, governance & reporting</h3>
              <p>
                Practical support for partners who need implementation structure: roles, routines, and evidence
                systems that stay workable over time.
              </p>
              <ul>
                <li>Implementation roadmaps and partner alignment</li>
                <li>Data quality checks and documentation</li>
                <li>Impact reporting that teams can maintain</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="container">
          <div className="grid">
            <h2>How we engage</h2>
            <p>
              We keep engagement simple and delivery-focused. Whether you are a community partner, institution, or
              business sponsor, we begin with clarity and build from there.
            </p>
          </div>
          <div className="cardGrid">
            <div className="card">
              <h3>Step 1: Discovery</h3>
              <p>
                Define goals, constraints, and success measures. We assess feasibility, delivery capacity, and the
                data needed for transparent reporting.
              </p>
            </div>
            <div className="card">
              <h3>Step 2: Design</h3>
              <p>
                Build the plan: technical approach, governance, implementation routines, and a timeline that
                matches budget and on-the-ground realities.
              </p>
            </div>
            <div className="card">
              <h3>Step 3: Delivery</h3>
              <p>
                Implement and train. We focus on maintainability, spare parts planning, and clear ownership so
                systems keep working.
              </p>
            </div>
            <div className="card">
              <h3>Step 4: Monitoring & reporting</h3>
              <p>
                Track outcomes with lightweight monitoring. Reporting is written for decision-makers and partners
                and designed to reduce greenwashing risk.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Swipe />

      <Section>
        <div className="container">
          <div className="grid">
            <h2>Who we support</h2>
            <p>
              We work with partners who want impact that can be implemented and evidenced.
            </p>
          </div>
          <div className="cardGrid">
            <div className="card">
              <h3>Communities</h3>
              <p>
                Off-grid and under-served communities seeking clean power, clean cooking, and durable local
                services.
              </p>
            </div>
            <div className="card">
              <h3>Institutions</h3>
              <p>
                Clinics, schools, and public services that require reliable electricity for operations and safety.
              </p>
            </div>
            <div className="card">
              <h3>Businesses & investors</h3>
              <p>
                Organisations looking to sponsor projects, strengthen supply chains, or build credible climate
                programmes with transparent reporting.
              </p>
            </div>
            <div className="card">
              <h3>Entrepreneurs</h3>
              <p>
                Productive-use businesses that create jobs and make energy infrastructure economically sustainable.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="container">
          <div className="grid">
            <h2>Start a conversation</h2>
            <p>
              Tell us where you operate, who you serve, and what outcomes matter. We will recommend a pathway
              that fits your context and can be delivered credibly.
            </p>
          </div>
        </div>
      </Section>

      <Footer />
    </PageShell>
  );
}
