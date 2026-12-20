import ImageDisplay from "../components/ImageDisplay";
import MarkdownSection from "../components/MarkdownSection";
import ProjectLinks from "../components/ProjectLinks";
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
      <Section className="bg-sky-300 text-text-light flex justify-center">
        <div className="mx-auto flex w-full max-w-8xl flex-row items-center justify-center gap-8 md:flex-row">
          <div className="w-full max-w-200 ml-20">
            <MarkdownSection
              name="All Might"
              description={MarkdownText.AllMight}
            />
          </div>
          <div className="w-full max-w-250 items-center">
            <ImageDisplay
              imageLocation="images/MyHeroSnap-cropped/CustomCard-All_Might.png"
              altText="6 Cost, 18 Power, can only be placed if you are losing this location by 10 or more Power"
              coverImage={true}
              className="max-h-200"
            />
          </div>
        </div>
      </Section>
      <Section className="bg-sky-200 text-text-light">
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
