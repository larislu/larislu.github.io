import { ImageCarousel } from "../../../../components/ImageCarousel";
import { ZoomableImage } from "../../../../components/ZoomableImage";
import styles from "./ArtGallery.module.css";

import Furina from "../../../../assets/furina.jpg";
import Alhaitham from "../../../../assets/alhaitham.jpg";
import Woman from "../../../../assets/woman.jpg";
import Clouds from "../../../../assets/clouds.jpg";
import Stag from "../../../../assets/stag.jpg";
import Silksong from "../../../../assets/silksong.jpg";
import Bridge from "../../../../assets/bridge.jpg";

// TODO:
// - swap to jpgs for smaller file size and faster loading

const ArtGallery = () => {
  return (
    <div className={styles.content}>
      <h3 className={styles.header}>sketchbook, watercolor, gouache</h3>
      <ImageCarousel
        images={[
          {
            src: Bridge,
            alt: "Ink and watercolor painting of a stone arch bridge over a river",
          },
          { src: Stag, alt: "Sketchbook drawing of a stag" },
          { src: Silksong, alt: "Sketchbook drawing of Silksong" },
        ]}
        imageClassName={styles.image}
        slideClassName={styles.slide}
        containerClassName={styles.track}
        options={{ loop: true, align: "start" }}
      />
      <h3 className={styles.header}>digital art</h3>
      <div className={styles.row}>
        <ZoomableImage
          src={Clouds}
          alt="Digital painting study of clouds"
          className={styles.image}
          buttonClassName={styles.zoom}
        />
        <ZoomableImage
          src={Woman}
          alt="Digital portrait study of a woman"
          className={styles.image}
          buttonClassName={styles.zoom}
        />
      </div>
      <h3 className={styles.header}>fanart</h3>
      <div className={styles.row}>
        <ZoomableImage
          src={Alhaitham}
          alt="Digital fanart of Alhaitham"
          className={styles.image}
          buttonClassName={styles.zoom}
        />
        <ZoomableImage
          src={Furina}
          alt="Digital fanart of Furina"
          className={styles.image}
          buttonClassName={styles.zoom}
        />
      </div>
    </div>
  );
};

export default ArtGallery;
