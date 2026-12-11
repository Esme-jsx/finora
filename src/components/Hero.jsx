import "../styles/Hero.css";

const Hero = ({ eyebrow, title, description, ctaText, ctaLink }) => {
  return (
    <section className="hero">
      <p className="hero-eyebrow">{eyebrow}</p>
      <h1 className="hero-title">{title}</h1>
      <p className="hero-description">{description}</p>
      <a className="hero-cta" href={ctaLink}>
        {ctaText}
      </a>
    </section>
  );
};

export default Hero;
