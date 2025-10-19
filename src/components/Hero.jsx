import goldroger from "../assets/goldroger.jpeg";

function Hero() {
  const heroInfo = {
    heading: "Hi,I'm Harrison, a pirate",
    paragraph:
      "I am going to be the one that starts a new era in this world. The government all around the world are going to be scared of me that they have to kill me.",
    };

  return (
    <div className="heroContain">
        <div className="heroSec">
            <img src={goldroger} alt="Gold Roger" className="hero-image" />
        </div>
        <div className="heroSec">
            <h1 className="hero-title">{heroInfo.heading}</h1>
            <p className="hero-paragraph">{heroInfo.paragraph}</p>
      </div>
      <div className="heroSec"><a href="#" className="resumeLink">
                Download Resume
            </a></div>
    </div>
  );
}

export default Hero;
