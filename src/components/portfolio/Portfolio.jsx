import "./portfolio.css";
import IMG1 from "../../assets/CloudInfrastructure.jpg";
import IMG2 from "../../assets/CICD&Automation.avif";
import IMG3 from "../../assets/ServerManagement.jpg";
import IMG4 from "../../assets/Security&Hardening.jpg";
import IMG5 from "../../assets/Networking.jpg";
import IMG6 from "../../assets/Monitoring&Alerts.png";

const projects = [
  {
    id: 1,
    image: IMG1,
    title: "Cloud Infrastructure",
    github: "#",
    demo: "#",
    description:
      "Provisioned AWS EC2, S3, RDS, Route53, VPC and managed Azure, Contabo, Xserver, Kusanagi, Onamae environments.",
  },
  {
    id: 2,
    image: IMG2,
    title: "CI/CD & Automation",
    github: "#",
    demo: "#",
    description:
      "Set up Jenkins, GitHub Actions, CodePipeline and implemented deployment automation & container pipelines with Docker.",
  },
  {
    id: 3,
    image: IMG3,
    title: "Server Management",
    github: "#",
    demo: "#",
    description:
      "Configured Nginx, Apache, IIS servers, set up domains/subdomains, SSL certificates, and optimized server performance.",
  },
  {
    id: 4,
    image: IMG4,
    title: "Security & Hardening",
    github: "#",
    demo: "#",
    description:
      "Implemented SSH hardening, firewall rules, SSL certificates, access control and secure server practices.",
  },
  {
    id: 5,
    image: IMG5,
    title: "Networking",
    github: "#",
    demo: "#",
    description:
      "Managed MikroTik & Cisco routers, LAN/WAN setups, FTP servers, and integrated attendance systems.",
  },
  {
    id: 6,
    image: IMG6,
    title: "Monitoring & Alerts",
    github: "#",
    demo: "#",
    description:
      "Configured Prometheus, Grafana, AWS CloudWatch dashboards for server monitoring, alerting, and performance tracking.",
  },
];

const Portfolio = () => {
  return (
    <section id="work">
      <h5>Professional Expertise</h5>
      <h2>Systems & Cloud Experience</h2>

      <div className="container portfolio__container">
        {projects.map(({ id, image, title, github, demo, description }) => {
          return (
            <article className="portfolio__item" key={id}>
              <div className="portfolio__item-image">
                <img src={image} alt={title} />
              </div>

              <div className="bottom">
                <span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </span>

                <span className="portfolio__item-cta">
                  {/* <a href={github} className="btn" target="__blank">
                    Github
                  </a>
                  <a href={demo} className="btn btn-primary" target="__blank">
                    Live Demo
                  </a> */}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Portfolio;
