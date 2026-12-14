import "./toolbox.css";
import styles from "./Sandbox.module.css";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import NavBarSpacer from "../../components/NavBarSpacer";
import { Card } from "../../components/Card";
import { toolComponents } from "./tabs";
import { defaultToolId, isToolId, toolList } from "./toolList";
import { TOOLBOX_ROOT_ID } from "./toolboxRoot";
import { RiArrowDropDownLine } from "@remixicon/react";
import { RiArrowDropRightLine } from "@remixicon/react";

// Personal tools, picked from the Sandbox menu in the NavBar. The active tool is
// kept in ?tool= so it survives reloads and can be linked, alongside ?page=sandbox.
const Sandbox = () => {
  const [searchParams] = useSearchParams();
  const toolParam = searchParams.get("tool");
  const activeId = isToolId(toolParam) ? toolParam : defaultToolId;
  const Tool = toolComponents[activeId];
  const label = toolList.find((t) => t.id === activeId)?.label;
  const [aboutOpen, setAboutOpen] = useState(false);

  // return (
  //   <div id={TOOLBOX_ROOT_ID} className="toolbox">
  //     <NavBarSpacer />
  //     <h1>tool sandbox</h1>
  //     <div className={styles.app}>
  //       <main>
  //         <Tool />
  //       </main>
  //     </div>
  //   </div>
  // );
  return (
    <div id={TOOLBOX_ROOT_ID} className={styles.page}>
      <NavBarSpacer />
      <div className={styles.header}>
        <h1>tool sandbox</h1>
        <div className={styles.about} data-open={aboutOpen}>
          <button
            type="button"
            className={styles.aboutToggle}
            aria-expanded={aboutOpen}
            aria-controls="sandbox-about"
            onClick={() => setAboutOpen((o) => !o)}
          >
            {aboutOpen ? <RiArrowDropDownLine /> : <RiArrowDropRightLine />}
            What is this?
          </button>
          <div id="sandbox-about" className={styles.aboutBody}>
            <div>
              <div className={styles.aboutInner}>
                <p>These are pages are basically my code playground.</p>
                <p>
                  If there's something I want to build for whatever reason
                  (personal usage, learning, testing, etc), I throw it here.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Card className={styles.card}>
        <h2>{label}</h2>
        <Tool />
      </Card>
    </div>
  );
};

export default Sandbox;
