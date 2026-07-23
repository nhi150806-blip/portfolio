import avatar from "../assets/avatar.jpg";
import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-text" data-aos="fade-right">

        <h3>Hello, I'm</h3>

        <h1>Yen Nhi</h1>

        <h2>Economics Student</h2>

        <p>
          Passionate about Data Analysis, Economic Research,
          Sustainability and Machine Learning.
        </p>

        <div className="buttons">

          <button>Download CV</button>

          <button>Contact Me</button>

        </div>

        <div className="social">

          <FaGithub />

          <FaLinkedin />

          <FaFacebook />

        </div>

      </div>

      <div className="hero-image" data-aos="fade-left">

        <img src={avatar} alt="avatar" />

      </div>

    </section>
  );
}

export default Hero;
<div className="social">
  <FaGithub />
  <FaLinkedin />
  <FaFacebook />
</div>