import Image from 'next/image';

/** 음식 사진. 불러오는 동안과 사진이 없을 때는 옅은 바탕만 보인다. */
export function Photo({
  src,
  alt = '',
  sizes,
  preload,
  className,
}: {
  src: string | null;
  alt?: string;
  sizes: string;
  preload?: boolean;
  className: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-line ${className}`}>
      {src && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
        />
      )}
    </div>
  );
}
