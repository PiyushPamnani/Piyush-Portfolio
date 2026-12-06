import { BsLinkedin, BsGithub, BsStackOverflow } from "react-icons/bs";

const SocialMediaLinks = () => {
  return (
    <div className="social_links">
      <a
        href="https://www.linkedin.com/in/piyushpamnani2001/"
        target="_blank"
        rel="noreferrer"
        aria-label="Piyush Pamnani on LinkedIn"
      >
        <BsLinkedin aria-hidden="true" />
      </a>
      <a
        href="https://github.com/PiyushPamnani"
        target="_blank"
        rel="noreferrer"
        aria-label="Piyush Pamnani on GitHub"
      >
        <BsGithub aria-hidden="true" />
      </a>
      <a
        href="https://stackoverflow.com/users/27458191/piyush-pamnani"
        target="_blank"
        rel="noreferrer"
        aria-label="Piyush Pamnani on Stack Overflow"
      >
        <BsStackOverflow aria-hidden="true" />
      </a>
    </div>
  );
};

export default SocialMediaLinks;
