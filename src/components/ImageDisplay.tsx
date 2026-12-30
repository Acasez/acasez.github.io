interface ImageProps {
  imageLocation: string;
  altText: string;
  imageCaption?: string;
  coverImage: boolean;
  // Styling
  className?: string;
  width?: string;
}

export default function ImageDisplay({
  imageLocation,
  altText,
  imageCaption,
  coverImage,
  className,
}: ImageProps) {
  return (
    <>
      <div
        className={
          coverImage ? "w-full" : "w-full md:w-[42%] md:max-w-200 md:shrink-0"
        }
      >
        {imageCaption ? (
          <div className="text-center text-xl cursive">
            <img
              className={`block h-auto w-full ${className ?? ""}`}
              src={imageLocation}
              alt={altText}
            />
            <p>{imageCaption}</p>
          </div>
        ) : (
          <img
            className={`block h-auto w-full ${className ?? ""}`}
            src={imageLocation}
            alt={altText}
          />
        )}
      </div>
    </>
  );
}
