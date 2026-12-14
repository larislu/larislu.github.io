import { useEffect, useState } from "react";
import { ImageCarousel } from "./ImageCarousel";
import { ZoomableImage } from "./ZoomableImage";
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
  alt1,
  alt2,
}: {
  image1: string;
  image2: string;
  alt1: string;
  alt2: string;
}) => {
  const isFullSized = useFullWindow();

  return isFullSized ? (
    <div className={styles.imageRow}>
      <ZoomableImage src={image1} alt={alt1} className={styles.img} />
      <ZoomableImage src={image2} alt={alt2} className={styles.img} />
    </div>
  ) : (
    <ImageCarousel
      images={[
        { src: image1, alt: alt1 },
        { src: image2, alt: alt2 },
      ]}
      imageClassName={styles.img}
    />
  );
};

export default ProjectImages;
