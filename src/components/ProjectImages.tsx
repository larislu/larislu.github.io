import React, { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { RiArrowLeftLine, RiArrowRightLine } from "@remixicon/react";
import styles from "./ProjectImages.module.css";

const BREAKPOINT = 800;

export const useFullWindow = () => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);

    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [setWidth]);

  return width > BREAKPOINT;
};

const ProjectImages = ({
  image1,
  image2,
}: {
  image1: string;
  image2: string;
}) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const isFullSized = useFullWindow();

  return isFullSized ? (
    <div className={styles.imageRow}>
      <img src={image1} className={styles.img} />
      <img src={image2} className={styles.img} />
    </div>
  ) : (
    <div className={styles.embla}>
      <div ref={emblaRef} className={styles.emblaViewport}>
        <div className={styles.emblaContainer}>
          <div className={styles.emblaSlide}>
            <img src={image1} className={styles.img} />
          </div>
          <div className={styles.emblaSlide}>
            <img src={image2} className={styles.img} />
          </div>
        </div>
      </div>

      <div className={styles.buttons}>
        <button
          className={styles.button}
          onClick={() => emblaApi?.scrollPrev()}
        >
          <RiArrowLeftLine size={16} />
        </button>
        <button
          className={styles.button}
          onClick={() => emblaApi?.scrollNext()}
        >
          <RiArrowRightLine size={16} />
        </button>
      </div>
    </div>
  );
};

export default ProjectImages;
