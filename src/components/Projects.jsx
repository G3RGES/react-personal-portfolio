import { Col, Container, Row } from "react-bootstrap";
import TrackVisibility from "./TrackVisibility";
import projImg13 from "../assets/img/project-img13.png";
import projImg16 from "../assets/img/project-img16.jpg";
import projImg17 from "../assets/img/project-img17.jpg";
import projImg18 from "../assets/img/Fany-3andak.png";
import projImg22 from "../assets/img/G3RGES_The-Movie-App.png";
import projImg23 from "../assets/img/the-wild-oasis.png";

import colorSharp2 from "../assets/img/color-sharp2.svg";
import ranoshImg from "../assets/img/ranosh-flowers.svg";
import bundleImg from "../assets/img/bundle-builder.svg";
import { ProjectCard } from "./ProjectCard";
import "animate.css";

export const Projects = () => {
  const projects3 = [
    {
      title: "Ranosh Flowers",
      description:
        "A bilingual flower shop website with WhatsApp ordering, built for a real client with React.",
      imgUrl: ranoshImg,
      link: "https://github.com/G3RGES/ranosh-flowers",
      demo: "https://ranosh-flowers.vercel.app",
    },
    {
      title: "Bundle Builder",
      description:
        "A responsive bundle builder with live pricing, variant selection and persistent state, built with React, Context API and Tailwind.",
      imgUrl: bundleImg,
      link: "https://github.com/G3RGES/bundle-builder",
      demo: "https://bundle-builder-tau-six.vercel.app",
    },
    {
      title: "The Wild Oasis ",
      description:
        "A modern cabin booking website built with React and powered by Supabase, featuring cabin listings, reservation functionality, and a polished, responsive user experience.",
      imgUrl: projImg23,
      link: "https://github.com/G3RGES/the-wild-oasis-website",
      demo: "https://the-wild-oasis-website-chi-lovat.vercel.app/",
    },
    {
      title: "The Movie App",
      description:
        "A React movie browsing application that lets users search for films, view details, and explore movie data using an external API.",
      imgUrl: projImg22,
      link: "https://github.com/G3RGES/The-Movie-App",
      demo: "https://the-movie-app-phi.vercel.app/",
    },
    {
      title: "Fany M3ak",
      description:
        "Graduation project built with React, emphasizing modular architecture and modern UI/UX practices.",
      imgUrl: projImg18,
      link: "https://github.com/nihalsabri/GP-ITI-App",
      demo: "https://gp-iti-website.vercel.app/",
    },
    {
      title: "FOODIE Website",
      description:
        "A React-based restaurant website featuring a modern UI, responsive design, and organized sections for menu, services, and contact information.",
      imgUrl: projImg17,
      link: "https://github.com/G3RGES/tasty-react",
      demo: "https://tasty-react-beta.vercel.app/",
    },
    {
      title: "Games Website",
      description:
        "A modern gaming landing page with dynamic sections, smooth animations, and a responsive layout designed to showcase gaming content",
      imgUrl: projImg16,
      link: "https://github.com/G3RGES/gaming-website",
      demo: "https://gaming-website-omega.vercel.app/",
    },
    {
      title: "META website",
      description:
        "A modern metaverse-themed landing page demonstrating advanced layouts, animations, and immersive UI design concepts.",
      imgUrl: projImg13,
      link: "https://github.com/G3RGES/metaverse-web",
      demo: "https://metaverse-web-pi.vercel.app/",
    },
  ];
  return (
    <section className="project" id="project">
      <Container>
        <Row>
          <Col size={12}>
            <TrackVisibility>
              {({ isVisible }) => (
                <div
                  className={
                    isVisible ? "animate__animated animate__fadeIn" : ""
                  }
                >
                  <h2>Projects</h2>
                  {/* <p>Projects I've done recently</p> */}
                  <Row>
                        {projects3.map((project, index) => {
                          return <ProjectCard key={index} {...project} />;
                        })}
                      </Row>
                      <h2>
                        More Projects are available on my{" "}
                        <a
                          href="https://github.com/G3RGES"
                          target="_blank"
                          rel="noreferrer noopener"
                        >
                          GitHub
                        </a>{" "}
                        Profile.
                      </h2>
                </div>
              )}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
      <img className="background-image-right" src={colorSharp2} alt=""></img>
    </section>
  );
};
