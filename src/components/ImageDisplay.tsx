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
      <div className={`${coverImage ? "w-full" : "w-600"}`}>
        {imageCaption ? (
          <div className="text-center text-xl cursive">
            <img src={imageLocation} alt={altText} />
            <p>{imageCaption}</p>
          </div>
        ) : (
          <img
            className={`${className ?? ""}`}
            src={imageLocation}
            alt={altText}
          />
        )}
      </div>
    </>
  );
}
