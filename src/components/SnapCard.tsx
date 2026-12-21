import ImageDisplay from "./ImageDisplay";
import MarkdownSection from "./MarkdownSection";
import Section from "./Section";
import type { SnapCard as SnapCardData } from "../types/snapCard";

interface SnapCardProps {
  markdownText: Record<string, string>;
  card: SnapCardData;
}

export default function SnapCard({ markdownText, card }: SnapCardProps) {
  const description = markdownText[card.name] ?? "";
  const imageName = card.name.replace(/[^A-Za-z0-9_]/g, "_");

  return (
    <Section className="bg-sky-300 text-text-light flex justify-center">
      <div className="mx-auto flex w-full max-w-8xl flex-row items-center justify-center gap-8 md:flex-row">
        <div className="w-full max-w-200 ml-20">
          <MarkdownSection
            name={card.name.replace(/_/g, " ")}
            description={description}
          />
        </div>
        <div className="w-full max-w-250 items-center flex flex-row">
          <ImageDisplay
            imageLocation={`images/MyHeroSnap-cropped/CustomCard-${imageName}.png`}
            altText={`${card.cost} Cost, ${card.power} Power. ${card.effect}`}
            coverImage={true}
            className="max-h-200"
          />
          {card.connectedCard && (
            <ImageDisplay
              imageLocation={`images/MyHeroSnap-cropped/CustomCard-${card.connectedCard}.png`}
              altText={`${card.connectedCard.replace(/_/g, " ")} connected card`}
              coverImage={true}
              className="max-h-200"
            />
          )}
        </div>
      </div>
    </Section>
  );
}
