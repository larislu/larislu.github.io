import NavBarSpacer from "../components/NavBarSpacer";
import { Card } from "../components/Card";
import AIGenerator from "../projects/AIGenerator";
import DarkMode from "../projects/DarkMode";
import DemoCaptures from "../projects/DemoCaptures";
import MBot from "../projects/MBot";
import styles from "./Projects.module.css";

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
      </div>
    </div>
  );
};

export default Projects;
