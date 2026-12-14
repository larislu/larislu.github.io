import useEmblaCarousel from "embla-carousel-react";
import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiSkipLeftLine,
  RiSkipRightLine,
} from "@remixicon/react";
import ModelGeneratorImage from "../assets/projects/model-generator-image.png";
import { useFullWindow } from "../components/ProjectImages";
import { ZoomableImage } from "../components/ZoomableImage";
import styles from "./projects.module.css";
import aiStyles from "./AIGenerator.module.css";

const AIGenerator = () => {
  const isFullSized = useFullWindow();

  const miniEmbla = (
    <div className={aiStyles.embla}>
      <div className={aiStyles.emblaViewport}>
        <div className={aiStyles.emblaContainer}>
          <div className={aiStyles.emblaSlide}>
            <video
              className={aiStyles.video}
              src="/videos/model-generator-vid.mp4"
              loop
              muted
              controls
            />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {isFullSized ? (
        <div className={aiStyles.imageRow}>
          <>
            <ZoomableImage
              className={aiStyles.image}
              src={ModelGeneratorImage}
              alt="AI Model Generator in Scenes"
            />
            <video
              className={aiStyles.video}
              src="/videos/model-generator-vid.mp4"
              loop
              muted
              controls
            />
          </>
        </div>
      ) : (
        miniEmbla
      )}
      <div className={styles.content}>
        <h3 className={styles.header}>AI 3D Model Generator in Scenes</h3>
        <div className={styles.text}>
          <span>
            I designed the integration of Polycam's AI Model Generator within
            the Scenes feature. Scenes allow users to combine multiple 3D
            captures into one. Creating a seemless experience between this and
            our existing AI Model Generator allows someone to quickly create any
            new model they might want and have it automatically be added to the
            scene.
          </span>
          <span>
            This led to a consistent 37.15% increase in 3D generator usage.
          </span>
        </div>
      </div>
    </>
  );
};

export default AIGenerator;
