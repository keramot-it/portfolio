import CTA from "./CTA";
import ME from "../../assets/keramot.png";
import "./header.css";
import HeadersSocials from "./HeadersSocials";
import { HiArrowNarrowDown } from "react-icons/hi";

const Header = () => {
  return (
    <header>
      <div className="container header__container">
        <h5>Hello I a'm</h5>
        <h1>
          <a href="/" className="logo">
            Keramot Ali
          </a>
        </h1>
        <h5 className="text-right">DevOps Engineer</h5>
        <CTA />
        <HeadersSocials />

        <div className="me">
          <img src={ME} alt="me" />
        </div>

        <a href="#contact" className="scroll__down">
          Scroll Down <HiArrowNarrowDown className="scroll__icon" />
        </a>
      </div>
    </header>
  );
};

export default Header;
