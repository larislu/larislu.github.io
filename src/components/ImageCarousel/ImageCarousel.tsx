import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType, EmblaOptionsType } from "embla-carousel";
import { RiArrowLeftLine, RiArrowRightLine } from "@remixicon/react";
import { ZoomableImage } from "../ZoomableImage";
import styles from "./ImageCarousel.module.css";

export type CarouselImage = { src: string; alt: string };

type ImageCarouselProps = {
  images: CarouselImage[];
  // Classes for each image.
  imageClassName?: string;
  // Classes for each slide. Slides are full width unless this changes it.
  slideClassName?: string;
  // Classes for the track that holds the slides, e.g. to space them out.
  containerClassName?: string;
  options?: EmblaOptionsType;
};

// A swipeable row of images with previous/next buttons. Each image opens
// full screen when clicked.
const ImageCarousel = ({
  images,
  imageClassName,
  slideClassName,
  containerClassName,
  options = { loop: true },
}: ImageCarouselProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel(options);
  // Hide the buttons when every image already fits.
  const [canScroll, setCanScroll] = useState(true);

  const updateCanScroll = useCallback((api: EmblaCarouselType) => {
    setCanScroll(api.canScrollPrev() || api.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    updateCanScroll(emblaApi);
    emblaApi.on("reInit", updateCanScroll).on("select", updateCanScroll);
    return () => {
      emblaApi.off("reInit", updateCanScroll).off("select", updateCanScroll);
    };
  }, [emblaApi, updateCanScroll]);

  const join = (...classes: (string | undefined)[]) =>
    classes.filter(Boolean).join(" ");

  return (
    <div className={styles.embla}>
      <div ref={emblaRef} className={styles.emblaViewport}>
        <div className={join(styles.emblaContainer, containerClassName)}>
          {images.map((image) => (
            <div
              key={image.src}
              className={join(styles.emblaSlide, slideClassName)}
            >
              <ZoomableImage
                src={image.src}
                alt={image.alt}
                className={imageClassName}
              />
            </div>
          ))}
        </div>
      </div>

      {canScroll && (
        <div className={styles.buttons}>
          <button
            type="button"
            className={styles.button}
            onClick={() => emblaApi?.scrollPrev()}
            aria-label="Previous image"
          >
            <RiArrowLeftLine size={16} />
          </button>
          <button
            type="button"
            className={styles.button}
            onClick={() => emblaApi?.scrollNext()}
            aria-label="Next image"
          >
            <RiArrowRightLine size={16} />
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageCarousel;
