import React from 'react';
import styled from 'styled-components';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import PageShell from '../components/PageShell';
import Seo from '../components/Seo';

const Content = styled.section`
  padding: 8% 5% 10% 5%;
  background: #ffffff;

  @media (min-width: 768px) {
    padding: 6% 8% 8% 8%;
  }

  @media (min-width: 1200px) {
    padding: 4% 8% 6% 8%;
  }

  h2 {
    margin: 0 0 12px 0;
    font-family: ${(props) => props.theme.fam.bla};
    color: #2e1910;
    font-size: 24px;

    @media (min-width: 1200px) {
      font-size: 34px;
    }
  }

  p {
    margin: 0;
    color: rgba(0, 0, 0, 0.68);
    line-height: 22px;
    font-family: ${(props) => props.theme.fam.regular};

    @media (min-width: 1200px) {
      font-size: 14px;
      line-height: 26px;
    }
  }

  .section {
    padding: 24px 0;
    border-top: 1px solid rgba(46, 25, 16, 0.12);
    display: grid;
    gap: 12px;
  }

  .section:first-of-type {
    border-top: none;
    padding-top: 0;
  }

  .quote {
    margin-top: 18px;
    padding: 18px 16px;
    border-left: 3px solid ${(props) => props.theme.color.blue};
    background: rgba(0, 156, 207, 0.06);
    font-family: ${(props) => props.theme.fam.italic};
    color: #333d29;
  }
  .imageBand {
    width: 100%;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 0 16px rgba(0, 0, 0, 0.06);
  }

  .imageBand img {
    width: 100%;
    display: block;
    object-fit: cover;
    max-height: 320px;
  }

  ul {
    margin: 0;
    padding-left: 18px;
    display: grid;
    gap: 8px;
    color: rgba(0, 0, 0, 0.68);
    font-family: ${(props) => props.theme.fam.regular};
    line-height: 22px;
  }

  .container {
    max-width: 1150px;
    margin: 0 auto;
    display: grid;
    gap: 24px;
  }

  .lead {
    display: grid;
    gap: 12px;
    max-width: 980px;
  }

  .split {
    display: grid;
    gap: 18px;
    align-items: start;

    @media (min-width: 992px) {
      grid-template-columns: 1.2fr 0.8fr;
    }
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

  .card p {
    color: rgba(0, 0, 0, 0.66);
  }

  .statRow {
    display: grid;
    gap: 12px;

    @media (min-width: 768px) {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  .stat {
    border-radius: 12px;
    border: 1px solid rgba(46, 25, 16, 0.12);
    background: rgba(0, 156, 207, 0.06);
    padding: 16px;
    display: grid;
    gap: 6px;
  }

  .stat strong {
    font-family: ${(props) => props.theme.fam.bla};
    color: #2e1910;
    font-size: 18px;
  }

  .stat span {
    font-family: ${(props) => props.theme.fam.regular};
    color: rgba(0, 0, 0, 0.66);
    line-height: 20px;
  }

  .links {
    display: grid;
    gap: 10px;
  }

  .links a {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 12px 14px;
    border-radius: 12px;
    border: 1px solid rgba(46, 25, 16, 0.12);
    background: #ffffff;
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.04);
    color: rgba(0, 0, 0, 0.72);
  }

  .links a:hover {
    border-color: rgba(0, 156, 207, 0.35);
  }
`;

export default function AboutPage() {
  return (
    <PageShell>
      <Seo
        title="About"
        description="Learn about Mweya Green Energy — a renewable energy and climate solutions company delivering clean energy infrastructure and climate-finance pathways across Africa."
        path="/about"
      />
      <PageHero
        title="Who We Are"
        subtitle="Mweya Green Energy develops renewable energy solutions and climate-finance pathways that strengthen livelihoods, reduce emissions, and protect nature."
      />
      <Content>
        <div className="container">
          <div className="lead">
            <h2>Company Profile</h2>
            <p>
              Mweya Green Energy is a renewable energy and climate solutions company operating across Africa with
              a strong footprint in East Africa. We design and deliver clean energy infrastructure for
              under-served communities and institutions, and we also structure climate-finance pathways—such as
              high-integrity carbon projects—that mobilise funding for community priorities.
            </p>
            <div className="quote">
              “We connect practical energy access with measurable climate action—so projects are both credible and
              useful on the ground.”
            </div>
          </div>

          <div className="statRow">
            <div className="stat">
              <strong>Renewable Energy Delivery</strong>
              <span>Solar mini-grids, institutional systems, and productive-use support.</span>
            </div>
            <div className="stat">
              <strong>Clean Cooking & Conservation</strong>
              <span>Reducing reliance on biomass to help slow deforestation and protect habitats.</span>
            </div>
            <div className="stat">
              <strong>Climate Finance & Carbon</strong>
              <span>Project development, monitoring, and reporting to fund community-led impact.</span>
            </div>
          </div>

          <div className="section">
            <h2>Overview (what we do)</h2>
            <div className="split">
              <div>
                <p>
                  We are best known for practical energy access work in Uganda and the broader East African
                  region—particularly around Kasese District near Queen Elizabeth National Park. In these
                  landscapes, energy choices and environmental outcomes are tightly linked. Our work prioritises
                  clean, affordable, and reliable power for households, small businesses, and public services.
                </p>
                <p>
                  In parallel, we support credible climate programmes that convert measurable emissions reductions
                  and nature-based outcomes into finance that can be reinvested locally. This helps communities and
                  institutions invest in essential services, expand energy access, and improve resilience.
                </p>
              </div>
              <div className="imageBand">
                <img src="/images/about-top.png" alt="Mweya work with communities" />
              </div>
            </div>
          </div>

          <div className="section">
            <h2>Mission & principles</h2>
            <div className="cardGrid">
              <div className="card">
                <h3>Mission</h3>
                <p>
                  Deliver clean energy and climate solutions that improve livelihoods, strengthen institutions, and
                  protect ecosystems—while maintaining transparency in measurement and reporting.
                </p>
              </div>
              <div className="card">
                <h3>How we measure credibility</h3>
                <p>
                  Clear boundaries, realistic baselines, practical monitoring routines, and partner-ready reporting
                  that avoids overclaiming.
                </p>
              </div>
              <div className="card">
                <h3>Community-first delivery</h3>
                <p>
                  We start with local needs and operating realities—then design systems that people can maintain
                  long after implementation.
                </p>
              </div>
              <div className="card">
                <h3>Productive use of energy</h3>
                <p>
                  We help entrepreneurs and institutions use electricity for income and essential services—so
                  energy systems are financially sustainable and locally valuable.
                </p>
              </div>
            </div>
          </div>

          <div className="section">
            <h2>Areas of focus</h2>
            <ul>
              <li>
                Solar mini-grids for off-grid and under-served communities, supporting households and small
                enterprises.
              </li>
              <li>
                Island electrification for fishing communities on island and lakeshore settlements where diesel
                and kerosene are costly and polluting.
              </li>
              <li>
                Clean cooking solutions such as efficient cookstoves and exploration of alternatives that reduce
                pressure on local forests.
              </li>
              <li>
                Productive-use enablement (e.g., cold storage, milling, salons, welding, charging stations) that
                strengthens local economies.
              </li>
              <li>
                Carbon and climate-finance programmes, including project development, monitoring, and impact
                reporting to channel finance into community priorities.
              </li>
            </ul>
          </div>

          <div className="section">
            <h2>How we work (end-to-end)</h2>
            <div className="cardGrid">
              <div className="card">
                <h3>1) Diagnose & scope</h3>
                <p>
                  Define the problem, set boundaries, assess feasibility, and select a delivery approach that
                  matches local capacity.
                </p>
              </div>
              <div className="card">
                <h3>2) Deliver & train</h3>
                <p>
                  Build systems people can operate and maintain—through clear roles, training, and practical
                  toolkits.
                </p>
              </div>
              <div className="card">
                <h3>3) Monitor & improve</h3>
                <p>
                  Track what matters with lightweight routines, verify data quality, and improve designs based on
                  field learning.
                </p>
              </div>
              <div className="card">
                <h3>4) Report with integrity</h3>
                <p>
                  Communicate outcomes clearly—what was measured, what changed, and what remains uncertain.
                </p>
              </div>
            </div>
          </div>

          <div className="section">
            <h2>Online presence</h2>
            <p>
              For project updates, photos, and announcements, follow our official channels.
            </p>
            <div className="links">
              <a href="https://www.facebook.com/MweyaGreenEnergyLtd/" target="_blank" rel="noreferrer">
                Facebook: Mweya Green Energy Ltd
              </a>
              <a href="https://www.linkedin.com/company/mweya-green-energy-ltd" target="_blank" rel="noreferrer">
                LinkedIn: Mweya Green Energy Ltd
              </a>
            </div>
          </div>
        </div>
      </Content>
      <Footer />
    </PageShell>
  );
}
