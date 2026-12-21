import ImageDisplay from "./ImageDisplay";
import MarkdownSection from "./MarkdownSection";
import Section from "./Section";

interface SnapCardProps {
  markdownText: Record<string, string>;
  cardName: string;
  connectedCard?: string;
}

export default function SnapCard({
  markdownText,
  cardName,
  connectedCard,
}: SnapCardProps) {
  const description = (
    markdownText[cardName] ??
    markdownText[cardName] ??
    ""
  ).replace(/_/g, "");

  return (
    <Section className="bg-sky-300 text-text-light flex justify-center">
      <div className="mx-auto flex w-full max-w-8xl flex-row items-center justify-center gap-8 md:flex-row">
        <div className="w-full max-w-200 ml-20">
          <MarkdownSection
            name={cardName.replace(/_/g, " ")}
            description={description}
          />
        </div>
        <div className="w-full max-w-250 items-center flex flex-row">
          <ImageDisplay
            imageLocation={`images/MyHeroSnap-cropped/CustomCard-${cardName}.png`}
            altText="6 Cost, 18 Power, can only be placed if you are losing this location by 10 or more Power"
            coverImage={true}
            className="max-h-200"
          />
          {connectedCard && (
            <ImageDisplay
              imageLocation={`images/MyHeroSnap-cropped/CustomCard-${connectedCard}.png`}
              altText="6 Cost, 18 Power, can only be placed if you are losing this location by 10 or more Power"
              coverImage={true}
              className="max-h-200"
            />
          )}
        </div>
      </div>
    </Section>
  );
}
