import React from 'react';
import styled from 'styled-components';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import PageShell from '../components/PageShell';
import Seo from '../components/Seo';

const Content = styled.section`
  background: #ffffff;
  padding: 8% 5% 10% 5%;

  @media (min-width: 768px) {
    padding: 6% 8% 8% 8%;
  }

  @media (min-width: 1200px) {
    padding: 4% 8% 6% 8%;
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

  h2 {
    margin: 0;
    font-family: ${(props) => props.theme.fam.bla};
    color: #2e1910;
    font-size: 22px;
    @media (min-width: 1200px) {
      font-size: 32px;
    }
  }

  p {
    margin: 0;
    max-width: 1000px;
    font-family: ${(props) => props.theme.fam.regular};
    color: rgba(0, 0, 0, 0.68);
    line-height: 22px;
    @media (min-width: 1200px) {
      font-size: 14px;
      line-height: 26px;
    }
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

  .container {
    max-width: 1150px;
    margin: 0 auto;
    display: grid;
    gap: 24px;
  }

  .split {
    display: grid;
    gap: 18px;
    align-items: center;

    @media (min-width: 992px) {
      grid-template-columns: 1.15fr 0.85fr;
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

  .pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    width: fit-content;
    padding: 6px 10px;
    border-radius: 999px;
    background: rgba(0, 156, 207, 0.08);
    border: 1px solid rgba(0, 156, 207, 0.18);
    font-family: ${(props) => props.theme.fam.medium};
    font-size: 11px;
    color: rgba(0, 0, 0, 0.7);
  }

  .cta {
    border-radius: 14px;
    border: 1px solid rgba(46, 25, 16, 0.12);
    background: linear-gradient(180deg, rgba(36, 52, 50, 0.06) 0%, rgba(0, 156, 207, 0.06) 100%);
    padding: 18px;
    display: grid;
    gap: 10px;
  }

  .cta a {
    width: fit-content;
    padding: 10px 14px;
    border-radius: 12px;
    border: 1px solid rgba(0, 156, 207, 0.35);
    background: rgba(0, 156, 207, 0.1);
    font-family: ${(props) => props.theme.fam.medium};
    color: rgba(0, 0, 0, 0.72);
  }

  .cta a:hover {
    border-color: rgba(0, 156, 207, 0.55);
  }
`;

export default function ProjectsPage() {
  return (
    <PageShell>
      <Seo
        title="Projects"
        description="View Mweya Green Energy projects across energy access and climate outcomes — solar mini-grids, island electrification, clean cooking programmes, and credible climate-finance delivery."
        path="/projects"
      />
      <PageHero
        title="Projects"
        subtitle="From solar mini-grids to clean cooking and climate-finance programmes — we deliver projects that can be operated, monitored, and reported with integrity."
      />
      <Content>
        <div className="container">
          <div className="section">
            <div className="split">
              <div>
                <h2>How projects start</h2>
                <p>
                  We begin with community needs, partner goals, and feasibility—then align a delivery pathway that
                  can be operated locally. In sensitive landscapes (such as communities near protected areas), we
                  also consider how energy choices affect deforestation pressure, wildlife habitat, and air quality.
                </p>
                <p>
                  We prioritise practical monitoring from day one. That means defining what data is realistic to
                  collect, who owns the process, and how progress will be reported. This makes projects more
                  durable and protects partner credibility.
                </p>
              </div>
              <div className="band">
                <img src="/images/map.png" alt="Project footprint map" />
              </div>
            </div>
          </div>

          <div className="section">
            <h2>Project portfolio</h2>
            <p>
              Our portfolio spans energy access and climate outcomes. Below are the main project types we
              structure and deliver.
            </p>

            <div className="cardGrid">
              <div className="card">
                <div className="pill">Energy Access</div>
                <h3>Solar mini-grids</h3>
                <p>
                  Localised solar PV systems that power households and small businesses in off-grid or under-served
                  areas.
                </p>
                <ul>
                  <li>Demand planning and productive-use enablement</li>
                  <li>Local operations and maintenance planning</li>
                  <li>Safety, reliability, and long-term viability</li>
                </ul>
              </div>

              <div className="card">
                <div className="pill">Energy Access</div>
                <h3>Island electrification</h3>
                <p>
                  Solar power for remote fishing communities on islands and lakeshores where diesel and kerosene are
                  costly and polluting.
                </p>
                <ul>
                  <li>Cold storage and value-chain enablement</li>
                  <li>Charging hubs and safe lighting</li>
                  <li>Operational training and maintenance routines</li>
                </ul>
              </div>

              <div className="card">
                <div className="pill">Conservation</div>
                <h3>Clean cooking programmes</h3>
                <p>
                  Improved cookstove and clean-cooking initiatives that reduce biomass consumption and help slow
                  deforestation.
                </p>
                <ul>
                  <li>Distribution models and adoption support</li>
                  <li>Monitoring routines aligned to real use</li>
                  <li>Community engagement and learning loops</li>
                </ul>
              </div>

              <div className="card">
                <div className="pill">Livelihoods</div>
                <h3>Productive use of energy</h3>
                <p>
                  Support for income-generating applications that make energy systems economically sustainable.
                </p>
                <ul>
                  <li>Micro-enterprise enablement and training</li>
                  <li>Appliance planning (milling, welding, salons)</li>
                  <li>Market linkage and operational guidance</li>
                </ul>
              </div>

              <div className="card">
                <div className="pill">Climate Finance</div>
                <h3>Carbon & climate-finance programmes</h3>
                <p>
                  Where relevant, we support credible carbon and climate-finance pathways that channel funding into
                  community-identified priorities.
                </p>
                <ul>
                  <li>Baseline and boundary design</li>
                  <li>MRV routines and evidence documentation</li>
                  <li>Transparent claims and partner-ready reporting</li>
                </ul>
              </div>

              <div className="card">
                <div className="pill">Systems</div>
                <h3>Impact monitoring & reporting</h3>
                <p>
                  Evidence systems that keep programmes credible over time—even as teams change and projects grow.
                </p>
                <ul>
                  <li>Data quality checks and governance</li>
                  <li>Quarterly learning notes and course correction</li>
                  <li>Clear reporting for stakeholders</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="section">
            <h2>Delivery model</h2>
            <p>
              We use a repeatable delivery model that protects outcomes and keeps monitoring practical.
            </p>
            <div className="cardGrid">
              <div className="card">
                <h3>1) Assess & scope</h3>
                <p>
                  Understand needs, constraints, and local capacity. Define the minimum viable system that can be
                  operated reliably.
                </p>
              </div>
              <div className="card">
                <h3>2) Design & align partners</h3>
                <p>
                  Set roles, governance, and a realistic implementation plan. Agree on what evidence will be
                  collected.
                </p>
              </div>
              <div className="card">
                <h3>3) Implement & train</h3>
                <p>
                  Deliver the system, train operators, and establish maintenance routines and supply planning.
                </p>
              </div>
              <div className="card">
                <h3>4) Monitor, learn, report</h3>
                <p>
                  Track outcomes, surface risks early, and report progress clearly for communities and partners.
                </p>
              </div>
            </div>
          </div>

          <div className="section">
            <h2>Partner with us</h2>
            <div className="cta">
              <p>
                If you’d like to sponsor, collaborate, or implement a project, contact us and we’ll match you with
                the right delivery pathway.
              </p>
              <a href="/contact">Start a partnership</a>
            </div>
          </div>
        </div>
      </Content>
      <Footer />
    </PageShell>
  );
}
