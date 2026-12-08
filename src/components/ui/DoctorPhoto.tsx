import styles from "./DoctorPhoto.module.css";

type DoctorPhotoProps = {
  photo: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  variant?: "portrait" | "editorial";
  priority?: boolean;
};

export function DoctorPhoto({
  photo,
  variant = "portrait",
  priority = false,
}: DoctorPhotoProps) {
  return (
    <figure className={`${styles.frame} ${styles[variant]}`}>
      <picture>
        <source
          type="image/webp"
          srcSet={`${photo.src}-480.webp 480w, ${photo.src}-800.webp 800w, ${photo.src}-1200.webp 1200w`}
          sizes="(max-width: 488px) calc(100vw - 40px), (max-width: 768px) 448px, (max-width: 1200px) 40vw, 460px"
        />
        <img
          src={`${photo.src}-800.webp`}
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
        />
      </picture>
    </figure>
  );
}
