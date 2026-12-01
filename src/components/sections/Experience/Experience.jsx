
import React from "react";
import "./Experience.css";

import image1 from "../../../assets/experience-images/experience-image1.webp";
import image2 from "../../../assets/experience-images/experience-image2.webp";
import image3 from "../../../assets/experience-images/experience-image3.webp";
import image4 from "../../../assets/experience-images/experience-image4.webp";
import image5 from "../../../assets/experience-images/experience-image5.webp";
import image6 from "../../../assets/experience-images/experience-image6.webp";
import image7 from "../../../assets/experience-images/experience-image7.webp";
import image8 from "../../../assets/experience-images/experience-image8.webp";
import image9 from "../../../assets/experience-images/experience-image9.webp";
import image10 from "../../../assets/experience-images/experience-image10.webp";
import image11 from "../../../assets/experience-images/experience-image11.webp";
import image12 from "../../../assets/experience-images/experience-image12.webp";

import { SectionTitle } from "../../shared/SectionTitle/SectionTitle";

export const Experience = () => {
  return (
    <section className="experience-container">
      <div className="experience-background-word">MEMÓRIAS</div>

      <div className="experience-heading">
        <SectionTitle title="A experiência" />
        <span className="experience-divider"></span>
      </div>

      <div className="experience-layout">
        <div className="experience-gallery">
          {/* Fotografias da colagem */}
          <img src={image2} alt="" className="photo photo-2" />
          <img src={image3} alt="" className="photo photo-3" />
          <img src={image4} alt="" className="photo photo-4" />
          <img src={image5} alt="" className="photo photo-5" />
          <img src={image6} alt="" className="photo photo-6" />
          <img src={image7} alt="" className="photo photo-7" />
          <img src={image8} alt="" className="photo photo-8" />
          <img src={image9} alt="" className="photo photo-9" />
          <img src={image10} alt="" className="photo photo-10" />
          <img src={image11} alt="" className="photo photo-11" />
          <img src={image12} alt="" className="photo photo-12" />

          {/* Fotografia principal */}
          <img
            src={image1}
            alt="Experiência na Companhia Sempre em Cena"
            className="photo photo-main"
          />
        </div>

        <div className="experience-content">
          <h2 className="experience-subtitle">
            Muito além do palco.
          </h2>

          <p className="experience-text">
            O teatro é feito de descobertas, encontros e experiências que vão
            muito além das apresentações. Em cada aula, os alunos exploram a
            criatividade, desenvolvem a expressão e constroem vínculos por meio
            do brincar e da criação coletiva.
          </p>

          <a
            href="https://www.instagram.com/ciasempreemcena/"
            target="_blank"
            rel="noopener noreferrer"
            className="experience-button"
          >
            Acompanhe nossas experiências no Instagram 
          </a>
        </div>
      </div>
    </section>
  );
};
