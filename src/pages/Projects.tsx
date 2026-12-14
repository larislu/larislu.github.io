import NavBarSpacer from "../components/NavBarSpacer";
import { Card } from "../components/Card";
import AIGenerator from "../projects/AIGenerator";
import DarkMode from "../projects/DarkMode";
import DemoCaptures from "../projects/DemoCaptures";
import MBot from "../projects/MBot";
import styles from "./Projects.module.css";
// import { RiGithubLine, RiLinkedinBoxFill, RiMailFill } from "@remixicon/react";

const Projects = () => {
  return (
    <div className={styles.page}>
      <NavBarSpacer />
      <h1>design project portfolio</h1>
      <div className={styles.printOnly}>
        This is a printed PDF copy of this page. My portfolio is best viewed as
        an website at LarisLu.github.io
      </div>
      <h2>polycam design projects</h2>
      <div className={styles.polycamProjects}>
        <Card className={styles.card}>
          <AIGenerator />
        </Card>
        <Card className={styles.card}>
          <DarkMode />
        </Card>
        <Card className={styles.card}>
          <DemoCaptures />
        </Card>
      </div>
      <h2>other fun projects</h2>
      <div className={styles.otherProjects}>
        <Card className={styles.card}>
          <MBot />
        </Card>
        {/* <div className={styles.footer}>
          {`(Also, one of my projects is creating this website from scratch with React! This page has a different experience on desktop vs mobile. It's also printable as a PDF. Check it out if you're curious.)`}{" "}
          <a className={styles.github} href="https://github.com/larislu/larislu.github.io">
            <RiGithubLine size={18} />
            GitHub
          </a>
        </div> */}
      </div>
    </div>
  );
};

export default Projects;
