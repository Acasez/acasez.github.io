import ProjectLinks from "./ProjectLinks";
import overviewMarkdown from "../markdown/Intro.md?raw";
import { parseMarkdownByHeaders } from "../utils/parseMarkdown";
import MarkdownSection from "./MarkdownSection";
import ImageDisplay from "./ImageDisplay";

const DESC = parseMarkdownByHeaders(overviewMarkdown);

export default function HeroSection() {
  return (
    <>
      <section id="top" className="bg-linear-to-b from-sky-300">
        <div className="flex flex-col gap-4 p-3 md:flex-row">
          <ImageDisplay
            imageLocation="images/AboutMe/Photo.jpg"
            altText="Picture of me"
            coverImage={false}
          />
          <div className="min-w-0 flex-1 text-lg text-black">
            <h2 className="m-1 text-center text-3xl underline sm:text-4xl">
              Heya!
            </h2>
            <MarkdownSection description={DESC.Overview} children={false} />
            <ProjectLinks
              itchLink="https://acasez.itch.io"
              githubLink="https://github.com/Acasez"
              webpageLinks={[
                {
                  url: "https://linkedin.com/in/edvin-skosgholm-sanne",
                  label: "LinkedIn",
                },
                {
                  url: "mailto:edvin.sanne@gmail.com",
                  label: "Mail",
                },
              ]}
            />
            <p />
          </div>
        </div>
      </section>
    </>
  );
}
