import React from 'react';
import styled from 'styled-components';
import { BiLogoFacebook, BiLogoInstagram, BiLogoLinkedin } from 'react-icons/bi';

const Wrapper = styled.section`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  background: url(/images/home.png);
  background-position: center center;
  background-size: cover;
  height: 100vh;
  width: 100%;
  @media (min-width: 768px) {
    height: 50vh;
  }
  @media (min-width: 1200px) {
    height: 100vh;
    justify-content: space-between;
  }
  .hero-inner {
    display: grid;
    gap: 8%;
    padding: 18% 5% 5% 5%;
    color: #fff;
    @media (min-width: 1200px) {
      gap: 10%;
    }
    h1 {
      font-family: ${(props) => props.theme.fam.medium};
      line-height: 30px;
      img {
        margin: 3% 0;
        width: 100%;
        @media (min-width: 1200px) {
          width: 73%;
        }
      }
      @media (min-width: 768px) {
        font-size: 50px;
        line-height: 48px;
      }
      @media (min-width: 1200px) {
        font-size: 50px;
        line-height: 42px;
      }
    }
    a {
      font-family: ${(props) => props.theme.fam.medium};
      color: #fff;
      text-decoration: none;
      &:hover {
        text-decoration: underline;
        color: #4ce;
      }
    }
  }
  .hero-icons {
    display: none;
    padding: 18% 5% 5% 5%;
    align-items: center;
    @media (min-width: 568px) {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      .icons {
        display: grid;
        gap: 10px;
        margin-top: 0;
      }
    }
    @media (min-width: 1200px) {
      .icons {
        margin-top: 0;
      }
    }
    p {
      transform: rotate(-90deg);
      color: #fff;
      width: auto;
      margin-top: 0;
      font-size: 10px;
      margin-left: 0;
      @media (min-width: 768px) {
        margin-left: 0;
      }
      @media (min-width: 1200px) {
        font-size: 15px;
      }
    }
    .line {
      display: none;
      @media (min-width: 768px) {
        display: block;
        height: 100px;
        margin-bottom: 30%;
        width: 3%;
        margin-left: 30%;
        background: #fff;
      }
      @media (min-width: 1200px) {
        height: 180px;
        margin-bottom: 0%;
        width: 6%;
        margin-left: 18%;
        background: #fff;
      }
    }
  }
`;

export default function Hero() {
  return (
    <Wrapper id="home">
      <div className="hero-inner">
        <h1>
          TRADE <br /> <img src="/images/text.png" alt="Trade for good" /> <br /> FOR GOOD
        </h1>

        <a href="/about">MWEYA GREEN ENERGY</a>
      </div>
      <div className="hero-icons">
        <div className="line"></div>
        <div className="icons">
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
            <BiLogoLinkedin size={24} color="white" className="custom-icon" />
          </a>
          <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
            <BiLogoInstagram size={24} color="white" className="custom-icon" />
          </a>
          <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
            <BiLogoFacebook size={24} color="white" className="custom-icon" />
          </a>
        </div>

        <p>follow us</p>
      </div>
    </Wrapper>
  );
}
