import React, { useState } from "react";
import styled from "styled-components";

const certifications = [
  {
    title: "OCI AI Foundations Associate",
    issuer: "Oracle",
    verify: "102010215OCI25AICFA",
    date: "July 2025",
    image: "/images/certifications/Oracle logo.png",
    imagePrev: "/images/certifications/OCI AI Certificate.jpg"
  },
  {
    title: "APEX Cloud Developer Professional",
    issuer: "Oracle",
    verify: "102010215APEX24CDOCP",
    date: "July 2025",
    image: "/images/certifications/Oracle logo.png",
    imagePrev: "/images/certifications/Oracle APEX Cloud Certificate.jpg"
  },
  {
    title: "Java Certified Foundations Associate",
    issuer: "Oracle",
    verify: "100772118JAVA8OJA",
    date: "Aug 2024",
    image: "/images/certifications/Oracle logo.png",
    imagePrev: "/images/certifications/Java Certificate.jpg"
  },
  {
    title: "Python Bootcamp",
    issuer: "Lets Upgrade",
    verify:"LUEРҮТMАY1241081",
    date: "May 2024",
    image: "/images/certifications/letsupgrade_in_logo.jpeg",
    imagePrev: "/images/certifications/Python Bootcamp.jpg"
  },
  // Add more if needed
];

const Container = styled.div`
  margin-top: 100px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 16px;
  z-index: 1;
`;

const Wrapper = styled.div`
  width: 100%;
  max-width: 1100px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;


const Title = styled.div`
  font-size: 52px;
  font-weight: 600;
  text-align: center;
  margin-bottom: 30px;
  color: ${({ theme }) => theme.text_primary};
  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

const Card = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  background: ${({ theme }) => theme.card};
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  border-radius: 12px;
  padding: 16px;
  cursor: pointer;
  transition: transform 0.2s ease;
  gap: 16px;

  &:hover {
    transform: scale(1.02);
  }
`;


const CertInfo = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  color: ${({ theme }) => theme.text_primary};
`;

const CertTitle = styled.h3`
  font-size: 20px;
  margin: 0;
`;

const CertIssuer = styled.p`
  color: ${({ theme }) => theme.text_secondary};
  margin: 8px 0 4px;
`;

const CertVerify = styled.p`
  color: ${({ theme }) => theme.text_secondary};
  margin: 0px 0 4px;
`;

const CertDate = styled.p`
  font-size: 14px;
  color: gray;
`;

const CertImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 10px;
  margin-right: 20px;
`;


const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 999;
  width: 100vw;
  height: 100vh;
  background: rgba(0,0,0,0.8);
  display: flex;
  justify-content: center;
  align-items: center;
`;

const ModalImage = styled.img`
  max-width: 90%;
  max-height: 90%;
  border: 5px solid white;
  border-radius: 10px;
`;

const Certifications = () => {
  const [previewImg, setPreviewImg] = useState(null);

  return (
    <Container id="certifications">
      <Title>Certifications</Title>
      <Wrapper>
        {certifications.map((cert, idx) => (
          <Card key={idx} onClick={() => setPreviewImg(cert.imagePrev)}>
            <CertImage src={cert.image} alt={cert.title} />
            <CertInfo>
                <CertTitle>{cert.title}</CertTitle>
                <CertIssuer>{cert.issuer}</CertIssuer>
                <CertVerify>{cert.verify}</CertVerify>
                <CertDate>{cert.date}</CertDate>
            </CertInfo>
        </Card>

        ))}
      </Wrapper>

      {previewImg && (
        <ModalOverlay onClick={() => setPreviewImg(null)}>
          <ModalImage src={previewImg} alt="Certificate Preview" />
        </ModalOverlay>
      )}
    </Container>
  );
};

export default Certifications;
