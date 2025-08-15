import React from "react";
import styled from "styled-components";
import { Bio } from "../../data/constants";
import Typewriter from "typewriter-effect";
import HeroBgAnimation from "../HeroBgAnimation";
import { motion } from "framer-motion";
import {
  headContainerAnimation,
  headContentAnimation,
  headTextAnimation,
} from "../../utils/motion";
import Spline from "@splinetool/react-spline";
import StarCanvas from "../canvas/Stars";
const HeroContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 0px;
  position: relative;
  padding: 30px;
  z-index: 1;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 70% 95%, 0 100%);

  @media (max-width: 1000px) {
    padding: 20px 16px;
    margin-top: 80px;
  }

  @media (max-width: 640px) {
    padding: 16px;
  }
`;

const HeroInnerContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1600px;
  gap: 40px;

  @media (max-width: 960px) {
    flex-direction: column;
    gap: 60px;
    margin-top:80px
  }
`;

const HeroLeftContainer = styled.div`
  flex: 1;
  max-width: 600px;
  z-index: 2;

  @media (max-width: 1000px) {
    order: 2;
    align-items: center;
    text-align: center;
  }
`;

const HeroRightContainer = styled.div`
  flex-shrink: 0;
  width: 650px;
  height: 630px;
  position: relative;
  z-index: 1;

  @media (max-width: 1000px) {
    display:none
  }

  & > div {
    width: 100%;
    height: 100%;
  }
`;

const Title = styled.div`
  font-weight: 700;
  font-size: 50px;
  color: ${({ theme }) => theme.text_primary};
  line-height: 68px;

  @media (max-width: 1000px) {
    font-size: 40px;
    line-height: 48px;
    margin-bottom: 8px;
  }
  
  @media (min-width: 1000px) and (max-width:1200px) {
    font-size: 33px;
    line-height: 48px;
    margin-bottom: 8px;
  }
`;

const TextLoop = styled.div`
  font-weight: 600;
  font-size: 32px;
  display: flex;
  gap: 12px;
  color: ${({ theme }) => theme.text_primary};
  line-height: 68px;

  @media (max-width: 1000px) {
    font-size: 22px;
    line-height: 48px;
    margin-bottom: 16px;
    justify-content: center;
  }
  
  @media (min-width: 1000px) and (max-width:1200px) {
    font-size: 17px;
    line-height: 48px;
    margin-bottom: 16px;
    justify-content: start;
  }
`;

const Span = styled.div`
  cursor: pointer;
  color: ${({ theme }) => theme.primary};
`;

const SubTitle = styled.div`
  font-size: 20px;
  line-height: 32px;
  margin-bottom: 42px;
  color: ${({ theme }) => theme.text_primary + 95};

  @media (max-width: 960px) {
    font-size: 16px;
    line-height: 32px;
  }
  @media (min-width: 1000px) and (max-width:1200px) {
    font-size: 13px;
    line-height: 32px;
  }
`;

const ResumeButton = styled.a`
  appearance: button;
  text-decoration: none;
  width: 95%;
  max-width: 300px;
  text-align: center;
  padding: 16px 0;
  background: linear-gradient(225deg, hsla(271, 100%, 50%, 1), hsla(294, 100%, 50%, 1));
  box-shadow: 20px 20px 60px #1f2634, -20px -20px 60px #1f2634;
  border-radius: 50px;
  font-weight: 600;
  font-size: 20px;
  color: white;

  &:hover {
    transform: scale(1.05);
    transition: all 0.4s ease-in-out;
    box-shadow: 20px 20px 60px #1f2634;
    filter: brightness(1);
  }

  @media (max-width: 640px) {
    padding: 12px 0;
    font-size: 18px;
  }

  @media (min-width: 1000px) and (max-width:1200px) {
    padding: 12px 0;
    font-size: 16px;
    width: 95%;
    max-width: 200px;
  }
`;

const HeroBg = styled.div`
  position: absolute;
  display: flex;
  justify-content: end;
  top: 50%;
  left: 50%;
  width: 100%;
  height: 100%;
  max-width: 1360px;
  overflow: hidden;
  transform: translate(-50%, -50%);
  padding: 0 30px;

  @media (max-width: 960px) {
    justify-content: center;
    padding: 0;
  }
`;

const Hero = () => {
  return (
    <div id="About">
      <HeroContainer>
        <HeroBg>
          <StarCanvas />
          <HeroBgAnimation />
        </HeroBg>

        <motion.div {...headContainerAnimation}>
          <HeroInnerContainer>
            <HeroLeftContainer>
              <motion.div {...headTextAnimation}>
                <Title>
                  Hi, I am <br /> {Bio.name}
                </Title>
                <TextLoop>
                  I am a
                  <Span>
                    <Typewriter
                      options={{
                        strings: Bio.roles,
                        autoStart: true,
                        loop: true,
                      }}
                    />
                  </Span>
                </TextLoop>
              </motion.div>

              <motion.div {...headContentAnimation}>
                <SubTitle>{Bio.description}</SubTitle>
              </motion.div>

              <ResumeButton href={Bio.resume} target="_blank">
                Check Resume
              </ResumeButton>
            </HeroLeftContainer>

            <HeroRightContainer>
              <motion.div {...headContentAnimation}>
                <Spline scene="https://prod.spline.design/aQzDMsULXx5vGycV/scene.splinecode" />
              </motion.div>
            </HeroRightContainer>
          </HeroInnerContainer>
        </motion.div>
      </HeroContainer>
    </div>
  );
};

export default Hero;
