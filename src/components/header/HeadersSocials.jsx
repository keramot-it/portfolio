import { BsLinkedin, BsGithub, BsYoutube, BsTwitter } from "react-icons/bs";
import {
  FaTwitterSquare,
  FaYoutubeSquare,
  FaGithubSquare,
  FaLinkedin,
} from "react-icons/fa";
import { SiMicrosoftteams } from "react-icons/si";  // 🔹 Teams icon import

const HeadersSocials = () => {
  return (
    <div className="header__socials">
      <a href="https://www.linkedin.com/in/keramot-cloud/" target="__blank">
        <FaLinkedin className="social_icons" />
      </a>
      <a href="https://github.com/keramot-it" target="__blank">
        <FaGithubSquare className="social_icons" />
      </a>
      {/* <a href="https://youtube.com/mhhasib" target="__blank">
        <FaYoutubeSquare className="social_icons" />
      </a> */}
      <a href="https://x.com/keramot1" target="__blank">
        <FaTwitterSquare className="social_icons" />
      </a>
      <a href="mailto:keramot.it@gmail.com" target="__blank">  
        <SiMicrosoftteams className="social_icons" />   {/* 🔹 Teams Icon */}
      </a>
    </div>
  );
};

export default HeadersSocials;

