import ImageDisplay from "../components/ImageDisplay";
import MarkdownSection from "../components/MarkdownSection";
import Section from "../components/Section";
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
      <Section className="bg-gray-400 text-text-light">
        <MarkdownSection name="Intro" description={MarkdownText.Overview} />
      </Section>
      <Section className="bg-gray-400 text-text-light">
        <MarkdownSection name="Deku" description={MarkdownText.Deku} />
        <ImageDisplay
          imageLocation="images/MyHeroSnap/CustomCard-Deku.png"
          altText="The game in play"
          coverImage={false}
        />
      </Section>
    </>
  );
}
