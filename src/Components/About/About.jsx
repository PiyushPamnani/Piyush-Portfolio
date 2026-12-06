import ME from "../../assets/about-piyush.webp";
import { FiLinkedin, FiGithub, FiArrowUpRight } from "react-icons/fi";
import "./about.css";

const EXPERIENCE = "2+ Years";

const PROFILE_CARDS = [
  {
    href: "https://www.linkedin.com/in/piyushpamnani2001/",
    Icon: FiLinkedin,
    title: "Experience",
    value: EXPERIENCE,
    cta: "View on LinkedIn",
  },
  {
    href: "https://github.com/PiyushPamnani",
    Icon: FiGithub,
    title: "Projects",
    value: "Code & Live Demos",
    cta: "View on GitHub",
  },
];

const About = () => {
  return (
    <section id="about">
      <h5>Get To Know</h5>
      <h2>About Me</h2>

      <div className="container about__container">
        <div className="about_me">
          <div className="about_me-img">
            <img
              src={ME}
              alt="Piyush Pamnani"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="about_content">
          <div className="about_cards">
            {PROFILE_CARDS.map(({ href, Icon, title, value, cta }) => (
              <a
                key={title}
                href={href}
                target="_blank"
                rel="me noopener noreferrer"
                className="about_card about_card--link"
              >
                <Icon className="about_icon" aria-hidden="true" />
                <h3 className="about_card-title">{title}</h3>{" "}
                <small>{value}</small>{" "}
                <span className="about_card-cta">
                  {cta}
                  <FiArrowUpRight aria-hidden="true" />
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </span>
              </a>
            ))}
          </div>

          <p>
            Full Stack Software Developer with 2+ year of professional
            experience building scalable web applications. Worked at Deqode
            Solutions, where I have contributed to multiple production-grade
            projects, including a full-stack banking application and enterprise
            client projects, with brief exposure to blockchain-based
            integrations. Graduated in Electronics and Communication Engineering
            from MIT World Peace University, Pune with 8.66 CGPA. Completed
            multiple internships across product-based and service-based
            companies, gaining hands-on experience in scalable frontend,
            backend, and testing practices.
          </p>

          <a href="#contact" className="btn btn-primary">
            Let's Talk
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
