import React from 'react';
import styled from 'styled-components';

const Wrapper = styled.section`
  background: linear-gradient(180deg, #243432 0%, #1f2f2d 100%);
  color: #ffffff;
  padding: 14% 5% 10% 5%;
  display: grid;
  gap: 14px;

  @media (min-width: 568px) {
    padding: 10% 8% 8% 8%;
  }

  @media (min-width: 768px) {
    padding: 8% 8% 6% 8%;
  }

  @media (min-width: 992px) {
    padding: 6% 7% 4% 7%;
  }

  @media (min-width: 1200px) {
    padding: 5% 7% 3% 7%;
  }

  h1 {
    margin: 0;
    font-family: ${(props) => props.theme.fam.bla};
    letter-spacing: 0.5px;
    font-size: 28px;

    @media (min-width: 768px) {
      font-size: 40px;
    }

    @media (min-width: 1200px) {
      font-size: 52px;
    }
  }

  p {
    margin: 0;
    max-width: 900px;
    font-family: ${(props) => props.theme.fam.italic};
    color: rgba(255, 255, 255, 0.86);
    line-height: 22px;

    @media (min-width: 768px) {
      line-height: 26px;
      font-size: 14px;
    }

    @media (min-width: 1200px) {
      font-size: 15px;
      line-height: 28px;
    }
  }

  .accent {
    height: 2px;
    width: 90px;
    background: ${(props) => props.theme.color.blue};
  }
`;

export default function PageHero({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <Wrapper>
      <h1>{title}</h1>
      <div className="accent" />
      {subtitle ? <p>{subtitle}</p> : null}
    </Wrapper>
  );
}
