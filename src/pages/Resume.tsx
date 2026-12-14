import NavBarSpacer from "../components/NavBarSpacer";
import { Card } from "../components/Card";
import styles from "./Resume.module.css";

const Resume = () => {
  return (
    <div className={styles.page}>
      <div className={styles.title}>
        <NavBarSpacer />
        <h1>resume</h1>
        <a
          target="_blank"
          rel="noreferrer"
          href="https://drive.google.com/file/d/10LWTCsZbNqKGp9IX8icex26FPBN7XRQJ/view?usp=sharing"
        >
          View as PDF
        </a>
      </div>
      <Card className={styles.card}>
        <div className={styles.content}>
          <h2 className={styles.header}>
            Software Engineer @ <a href="https://poly.cam/">Polycam</a>
          </h2>
          <span>
            App that uses AI-assisted photogrammetry and LiDAR to create 3D
            models.
          </span>
          <h3 className={styles.team}>Fullstack Team</h3>
          <span>Nov 2022 - Mar 2026</span>
          <ul className={styles.list}>
            <li>
              Created the UI of critical user flows from scratch, such as the
              login/sign-up screens and library bulk deletion, for our
              AI-assisted photogrammetry and LiDAR 3D scanning application.
            </li>
            <li>
              Built design system components in both web and React Native, and
              helped maintain documentation consistency in Figma and test
              coverage in Storybook.
            </li>
            <li>
              Led the engineering effort for dark mode and a new re-branded
              color scheme to cement the app as a professional enterprise tool,
              and advocated for visual accessibility guidelines.
            </li>
            <li>
              Developed the cross-platform rich text editor for the 3D viewer
              comments tool, enabling real-time in-app collaboration via tagging
              someone's username or email address.
            </li>
            <li>
              Engineered the “change my email” flow from the front-end forms to
              the backend email triggers, drastically reducing the number of
              tickets received by customer support.
            </li>
            <li>
              Integrated the AI 3D generator into the Scenes as a product
              designer, going through the whole process from competitor
              research, design critique, to engineering handoff.
            </li>
          </ul>
          <span>
            Skills: TypeScript, React, React Native, Figma, HTML/CSS, Firebase,
            Git
          </span>
        </div>
      </Card>
      <Card className={styles.card}>
        <div className={styles.content}>
          <h2 className={styles.header}>
            Software Engineer @ <a href="https://www.compass.com/">Compass</a>
          </h2>
          <span>
            Real estate brokerage with an end-to-end workflow platform.
          </span>
          <h3 className={styles.team}>Transaction Management, Offers Team</h3>
          <span>Oct 2021 - Sep 2022</span>
          <ul className={styles.list}>
            <li>
              Delivered tools that assist both buyer and seller agents in
              managing transactions and offers under the Compass brokerage,
              creating an end-to-end process.
            </li>
            <li>
              Integrated an{" "}
              <a href="https://www.glide.com/">acquired startup's</a> product,
              one that helps buyer and seller real estate agents manage offers
              end-to-end, into the Compass app by bridging two separate tech
              stacks.
            </li>
            <li>
              Handled fast-paced communication with customer support while
              regularly on-call, diagnosing issues and writing post-mortems for
              incidents.
            </li>
          </ul>
          <h3 className={styles.team}>Insights & Analytics Team</h3>
          <span>Jan 2021 - Oct 2021</span>
          <ul className={styles.list}>
            <li>
              Built the frontend of a data dashboard app that allows an agent to
              generate insightful reports for their clients to better understand
              the housing market, given a set of filters and criteria.
            </li>
            <li>
              Drove decisions on which graphics libraries to use while
              collaborating with with UX designers, PMs, and other engineers.
            </li>
          </ul>
          <span>
            Skills: TypeScript, JavaScript, React, HTML/CSS, Python, Git
          </span>
        </div>
      </Card>
      <Card className={styles.card}>
        <div className={styles.content}>
          <h2 className={styles.header}>
            Junior Software Engineer @ <a href="https://vantor.com/">Vantor</a>
          </h2>
          <span>
            Geospatial intelligence. Formerly known as Maxar Technologies.
          </span>
          <h3 className={styles.team}>Engineering Team</h3>
          <span>Aug 2018 - Dec 2020</span>
          <ul className={styles.list}>
            <li>
              Prototyped a modular framework with chained algorithms to process
              raw radar data into viewable satellite photos.
            </li>
            <li>
              Developed solutions that greatly increased the speed of panning
              and zooming in an application with a map viewer, allowing the GIS
              analysts to work more efficiently.
            </li>
            <li>
              Crafted satellite-related web widgets as part of a contract
              project.
            </li>
          </ul>
          <span>Skills: C++, Python, Java, Vue, JavaScript</span>
        </div>
      </Card>
      <Card className={styles.card}>
        <div className={styles.content}>
          <h2 className={styles.header}>
            Global Data Insights and Analytics Intern @{" "}
            <a href="https://www.ford.com">Ford</a>
          </h2>
          <h3 className={styles.team}>Ford Credit, Pricing Analytics Team</h3>
          <span>May 2017 - Aug 2017</span>
          <ul className={styles.list}>
            <li>
              Designed an interactive dashboard to visualize the effect of cash
              incentives for the marketing team to gain a better understanding
              of historical financing trends.
            </li>
          </ul>
          <span>Skills: QlikView, SAS (Statistical Analysis System)</span>
        </div>
      </Card>
    </div>
  );
};

export default Resume;
