import NextImage from "next/image";

type ImageProps = {
  type?: "character" | "flag";
  alt?: string;
  loading?: "lazy" | "eager"; // eager: 화면 위쪽 그림이라 바로 불러온다
};

const images = {
  character: { src: "/images/character.png", size: 201, className: "size-201" },
  flag: { src: "/images/flag.png", size: 48, className: "size-48 rounded-scaled-media" },
};

// 장식용 그림이라 alt의 기본값은 비어 있다
export function Image({ type = "character", alt = "", loading = "lazy" }: ImageProps) {
  const image = images[type];

  return (
    <NextImage
      src={image.src}
      alt={alt}
      loading={loading}
      width={image.size}
      height={image.size}
      className={`shrink-0 object-cover ${image.className}`}
    />
  );
}
