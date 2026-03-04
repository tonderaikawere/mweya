import React from 'react';
import styled from 'styled-components';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import PageShell from '../components/PageShell';
import Seo from '../components/Seo';

const Section = styled.section`
  padding: 8% 5% 10% 5%;
  background: #ffffff;

  @media (min-width: 768px) {
    padding: 6% 8% 8% 8%;
  }

  @media (min-width: 1200px) {
    padding: 4% 8% 6% 8%;
  }
`;

const Grid = styled.div`
  display: grid;
  gap: 26px;
  align-items: stretch;

  @media (min-width: 992px) {
    grid-template-columns: 1fr 1.15fr;
    gap: 34px;
  }
`;

const ContactCard = styled.aside`
  position: relative;
  border-radius: 6px;
  overflow: hidden;
  min-height: 420px;
  background: url(/images/contact.png);
  background-size: cover;
  background-position: center center;
  display: grid;
  align-content: center;
  justify-items: center;
  padding: 22px;

  @media (min-width: 992px) {
    min-height: 520px;
  }

  .banner {
    width: 86%;
    background: #ffffff;
    padding: 14px 16px;
    text-align: center;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.16);

    h2 {
      margin: 0;
      font-family: ${(props) => props.theme.fam.bla};
      letter-spacing: 1px;
      color: #2e1910;
      font-size: 22px;

      @media (min-width: 1200px) {
        font-size: 26px;
      }
    }
  }

  .details {
    margin-top: 22px;
    display: grid;
    gap: 10px;
    color: rgba(255, 255, 255, 0.9);
    font-family: ${(props) => props.theme.fam.medium};
    text-align: center;
    font-size: 12px;
    line-height: 18px;
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);

    @media (min-width: 1200px) {
      font-size: 13px;
      line-height: 20px;
    }

    .line {
      margin: 0;
    }
  }
`;

const FormPanel = styled.div`
  display: grid;
  align-content: start;
  gap: 18px;
  padding: 8px 0;

  h2 {
    margin: 0;
    font-family: ${(props) => props.theme.fam.bla};
    color: #2e1910;
    font-size: 30px;
    letter-spacing: 1px;

    @media (min-width: 1200px) {
      font-size: 42px;
    }
  }

  .tagline {
    margin: -8px 0 10px 0;
    font-family: ${(props) => props.theme.fam.italic};
    color: rgba(0, 0, 0, 0.6);
    font-size: 12px;
  }

  form {
    display: grid;
    gap: 22px;
  }

  label {
    display: grid;
    gap: 10px;
    font-family: ${(props) => props.theme.fam.regular};
    color: rgba(0, 0, 0, 0.66);
    font-size: 12px;
  }

  input,
  textarea {
    width: 100%;
    border: none;
    border-bottom: 1px solid rgba(0, 0, 0, 0.35);
    padding: 10px 0;
    outline: none;
    font-family: ${(props) => props.theme.fam.regular};
    color: #2e1910;
    font-size: 13px;
    background: transparent;
    resize: none;
  }

  textarea {
    min-height: 70px;
  }

  button {
    margin-top: 10px;
    width: 100%;
    border: none;
    border-radius: 2px;
    padding: 14px 16px;
    cursor: pointer;
    background: #2e1910;
    color: #ffffff;
    font-family: ${(props) => props.theme.fam.bolder};
    letter-spacing: 1px;
    font-size: 12px;
  }
`;

export default function ContactPage() {
  return (
    <PageShell>
      <Seo
        title="Contact"
        description="Contact Mweya Green Energy to collaborate on renewable energy access, clean cooking, productive use of energy, and credible climate-finance programmes."
        path="/contact"
      />
      <PageHero
        title="Contact"
        subtitle="Let’s build credible climate action together. Send a message and we’ll respond as soon as possible."
      />

      <Section>
        <Grid>
          <ContactCard aria-label="Contact details">
            <div className="banner">
              <h2>CONTACT US</h2>
            </div>
            <div className="details">
              <p className="line">Email : bgreen@mweya.org</p>
              <p className="line">Mobile number : +263776845785</p>
              <p className="line">Address: 2 Natal Road, Belgravia, Harare, Zimbabwe</p>
            </div>
          </ContactCard>

          <FormPanel>
            <h2>GET IN TOUCH</h2>
            <p className="tagline">“GREEN REGARDS!”</p>
            <form>
              <label>
                Full Name
                <input type="text" name="name" autoComplete="name" />
              </label>
              <label>
                Email Address
                <input type="email" name="email" autoComplete="email" />
              </label>
              <label>
                What are you interested in?
                <input type="text" name="interest" />
              </label>
              <label>
                Your Message
                <textarea name="message" />
              </label>
              <button type="button">SEND MESSAGE</button>
            </form>
          </FormPanel>
        </Grid>
      </Section>

      <Footer showGetInTouch={false} />
    </PageShell>
  );
}
