import React, { useMemo, useState } from 'react';
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from 'react-icons/md';
import styled from 'styled-components';
import type { AppTheme } from '../theme/theme';

const Section = styled.section`
  padding: 10% 5%;
  background: #ffffff;
`;

const Header = styled.div`
  h2 {
    margin: 0;
    font-family: ${(props: { theme: AppTheme }) => props.theme.fam.bla};
    font-size: 27px;
    color: #2e1910;

    @media (min-width: 1200px) {
      font-size: 40px;
    }
  }

  p {
    margin: 10px 0 0;
    line-height: 20px;
    color: #000000a3;
    font-family: ${(props: { theme: AppTheme }) => props.theme.fam.italic};

    @media (min-width: 1200px) {
      font-size: 14px;
      line-height: 24px;
    }
  }
`;

const Cards = styled.div`
  margin-top: 48px;
  display: grid;
  grid-template-columns: 1.35fr 1fr 1fr;
  grid-template-rows: 260px auto;
  gap: 22px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    grid-template-rows: auto;
  }
`;

const Card = styled.article`
  background: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.08);
`;

const ActiveCard = styled(Card)`
  grid-column: 1;
  grid-row: 1 / span 2;

  @media (max-width: 900px) {
    grid-row: auto;
  }
`;

const ImageOnlyCard = styled(Card)`
  grid-row: 1;

  @media (max-width: 900px) {
    display: none;
  }
`;

const CardImage = styled.img`
  width: 100%;
  height: 260px;
  object-fit: cover;
  display: block;
`;

const Info = styled.div`
  position: relative;
  padding: 48px 34px 40px;
`;

const QuoteBadge = styled.div`
  position: absolute;
  top: -26px;
  left: 26px;
  width: 64px;
  height: 64px;
  border-radius: 999px;
  background: #ffffff;
  display: grid;
  place-items: center;
  box-shadow: 0 14px 28px rgba(0, 0, 0, 0.16);
`;

const QuoteIcon = styled.img`
  width: 22px;
  height: 22px;
  display: block;
`;

const Title = styled.h3`
  margin: 0;
  font-family: ${(props: { theme: AppTheme }) => props.theme.fam.bolder};
  font-size: 18px;
  color: rgba(0, 0, 0, 0.82);
`;

const Description = styled.p`
  margin: 12px 0 0;
  font-family: ${(props: { theme: AppTheme }) => props.theme.fam.regular};
  font-size: 12px;
  line-height: 18px;
  color: rgba(0, 0, 0, 0.56);
  max-width: 420px;
`;

const Nav = styled.div`
  grid-column: 2;
  grid-row: 2;
  display: flex;
  justify-content: center;
  gap: 14px;
  margin-top: 12px;

  @media (max-width: 900px) {
    display: none;
  }
`;

const MobileNav = styled.div`
  display: none;
  justify-content: center;
  gap: 14px;
  margin-top: 28px;

  @media (max-width: 900px) {
    display: flex;
  }
`;

const NavButton = styled.button`
  width: 46px;
  height: 46px;
  border-radius: 999px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  background: transparent;
  cursor: pointer;
  display: grid;
  place-items: center;
  padding: 0;

  svg {
    width: 18px;
    height: 18px;
    color: rgba(0, 0, 0, 0.7);
  }

  &:hover {
    border-color: rgba(0, 0, 0, 0.18);
  }

  &:focus-visible {
    outline: 2px solid rgba(0, 0, 0, 0.22);
    outline-offset: 2px;
  }

  &:active {
    transform: translateY(1px);
  }
`;

function Swipe() {
  const services = useMemo(
    () => [
      {
        title: 'Green Consulting',
        description:
          'We help businesses and universities define their carbon footprint and provide solutions to offset emissions',
        image: '/images/s1.png',
      },
      {
        title: 'Green Projects',
        description:
          'Project development support across land-use, agriculture, and nature-based solutions — from concept to delivery',
        image: '/images/s2.png',
      },
      {
        title: 'Sustainability Advisory',
        description:
          'Guidance on implementation, monitoring and reporting to support credible climate action and long-term impact',
        image: '/images/s3.png',
      },
      {
        title: 'Carbon Footprinting',
        description:
          'Baseline your emissions and identify reduction opportunities with clear, practical reporting for decision-making',
        image: '/images/s1.png',
      },
      {
        title: 'Offsetting Pathways',
        description:
          'Design credible offset strategies and connect to suitable projects aligned with your goals and context',
        image: '/images/s2.png',
      },
      {
        title: 'Impact Reporting',
        description:
          'Support for monitoring, evaluation, and communication of outcomes so progress can be tracked and shared',
        image: '/images/s3.png',
      },
    ],
    []
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const count = services.length;
  const active = services[activeIndex];
  const next1 = services[(activeIndex + 1) % count];
  const next2 = services[(activeIndex + 2) % count];

  const handlePrev = () => setActiveIndex((i) => (i - 1 + count) % count);
  const handleNext = () => setActiveIndex((i) => (i + 1) % count);

  return (
    <Section>
      <Header>
        <h2>OUR SERVICES</h2>
        <p>“We provide pathways for sustainable climate change mitigation.”</p>
      </Header>

      <Cards>
        <ActiveCard>
          <CardImage src={active.image} alt={active.title} />
          <Info>
            <QuoteBadge aria-hidden="true">
              <QuoteIcon src="/images/quote.png" alt="" />
            </QuoteBadge>
            <Title>{active.title}</Title>
            <Description>{active.description}</Description>
          </Info>
        </ActiveCard>

        <ImageOnlyCard>
          <CardImage src={next1.image} alt={next1.title} />
        </ImageOnlyCard>

        <Nav aria-label="Services navigation">
          <NavButton type="button" aria-label="Previous" onClick={handlePrev}>
            <MdKeyboardArrowLeft aria-hidden="true" />
          </NavButton>
          <NavButton type="button" aria-label="Next" onClick={handleNext}>
            <MdKeyboardArrowRight aria-hidden="true" />
          </NavButton>
        </Nav>

        <ImageOnlyCard>
          <CardImage src={next2.image} alt={next2.title} />
        </ImageOnlyCard>
      </Cards>

      <MobileNav aria-label="Services navigation">
        <NavButton type="button" aria-label="Previous" onClick={handlePrev}>
          <MdKeyboardArrowLeft aria-hidden="true" />
        </NavButton>
        <NavButton type="button" aria-label="Next" onClick={handleNext}>
          <MdKeyboardArrowRight aria-hidden="true" />
        </NavButton>
      </MobileNav>
    </Section>
  );
}

export default Swipe;
