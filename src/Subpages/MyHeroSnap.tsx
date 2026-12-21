import MarkdownSection from "../components/MarkdownSection";
import ProjectLinks from "../components/ProjectLinks";
import Section from "../components/Section";
import SnapCard from "../components/SnapCard";
import TitleSection from "../components/TitleSection";
import SnapText from "../markdown/MyHeroSnap.md?raw";
import { parseMarkdownByHeaders } from "../utils/parseMarkdown";

const MarkdownText = parseMarkdownByHeaders(SnapText);

export default function MyHeroSnap() {
  return (
    <>
      <TitleSection
        title="My Hero Snap"
        subtitle="My Hero Academia cards in Marvel Snap"
      />
      <Section className="bg-sky-200 text-text-light">
        <MarkdownSection name="Intro" description={MarkdownText.Overview}>
          <ProjectLinks
            webpageLinks={[
              {
                url: "https://joshey40.github.io/CustomMarvelSnap/CardMaker/ ",
                label: "Card Maker",
              },
              {
                url: "https://marvelsnapzone.com/cards/",
                label: "Marvel Snap Cards",
              },
            ]}
          />
        </MarkdownSection>
      </Section>
      <SnapCard
        key={"Hawks"}
        markdownText={MarkdownText}
        cardName={"Hawks"}
        connectedCard="Fierce_Feather"
      />
      {Object.keys(MarkdownText)
        .filter((cardName) => cardName !== "Overview")
        .map((cardName) => (
          <SnapCard
            key={cardName}
            markdownText={MarkdownText}
            cardName={cardName}
          />
        ))}
    </>
  );
}
