import "./about.css";
import ME from "../../assets/keramot_about.jpg";
import { FaAward } from "react-icons/fa";
import { FaCloud } from "react-icons/fa";
import { VscFolderLibrary } from "react-icons/vsc";

const About = () => {
  return (
    <section id="about">
      <h5>Get to Know</h5>
      <h2>About Me</h2>

      <div className="container about__container">
        <div className="about__me">
          <div className="about__me-image">
            <img src={ME} alt="About Image" />
          </div>
        </div>

        <div className="about__content">
          <div className="about__cards">
            <article className="about__card">
              <FaAward className="about__icon" />
              <h5>Experience</h5>
              <small>9+ years in IT, 2.6+ years in DevOps</small>
            </article>

            <article className="about__card">
              <FaCloud className="about__icon" />
              <h5>Cloud & Servers</h5>
              <small>AWS, Azure, Xserver, Contabo, Kusanagi</small>
            </article>

            <article className="about__card">
              <VscFolderLibrary className="about__icon" />
              <h5>Projects</h5>
              <small>50+ deployments & automation pipelines</small>
            </article>
          </div>

          <p>
            I am <strong>Md. Keramot Ali</strong>, a DevOps Engineer and Cloud Specialist with over 9 years of IT experience, 
            including 2.6 years in DevOps and 3.8 years in System Engineering.
          </p>

          <p>
            I specialize in <strong>AWS Cloud</strong> (EC2, S3, RDS, VPC, Route 53, CloudWatch), <strong>CI/CD pipelines</strong> 
            (GitHub Actions, Jenkins, Docker, AWS CodePipeline), and <strong>server management</strong> (Nginx, Apache, IIS). 
            I have hands-on expertise in <strong>containerization</strong>, <strong>infrastructure automation</strong>, and 
            <strong>monitoring solutions</strong> using Prometheus and Grafana.
          </p>

          <p>
            Beyond DevOps, I also have experience in networking (MikroTik, Cisco), hosting platforms (Xserver, Contabo, Kusanagi), 
            and WordPress optimization. My passion lies in automating workflows, enhancing system reliability, 
            and ensuring smooth delivery pipelines for businesses.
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
