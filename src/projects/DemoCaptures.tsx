import DemoLibrary from "../assets/projects/demo-library.png";
import DemoTooltip from "../assets/projects/demo-tooltip.png";
import ProjectImages from "../components/ProjectImages";
import styles from "./projects.module.css";

const DemoCaptures = () => {
  return (
    <>
      <ProjectImages
        image1={DemoTooltip}
        alt1="Tooltip on a demo capture"
        image2={DemoLibrary}
        alt2="Demo captures in the library"
      />
      <div className={styles.content}>
        <h3 className={styles.header}>Demo Captures</h3>
        <span>
          Polycam has a slew of features, many of them being behind a paywall.
          We wanted to create demo captures that let them sample features and
          see the value behind the higher tiers. New accounts were to include a
          few captures, one of each type. The changes are not saved and the user
          is given indication if they're using a paywalled feature.
        </span>
      </div>
    </>
  );
};

export default DemoCaptures;
