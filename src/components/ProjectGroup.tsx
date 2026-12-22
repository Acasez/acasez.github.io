import { Fragment } from "react/jsx-runtime";
import type { PortfolioProject } from "../constants/PortfolioIndexProjects";
import type { TagName } from "../constants/TagGroups";
import ImageDisplay from "./ImageDisplay";
import MarkdownSection from "./MarkdownSection";
import ProjectLinks from "./ProjectLinks";
import ProjectTags from "./ProjectTags";
import Section from "./Section";
import TitleSection from "./TitleSection";

interface ProjectGroupProps {
  title: string;
  subtitle: string;
  projects: PortfolioProject[];
  selectedTag: TagName | null;
  dividerBefore?: boolean;
}

export function ProjectGroup({
  title,
  subtitle,
  projects,
  selectedTag,
  dividerBefore = false,
}: ProjectGroupProps) {
  if (projects.length === 0) return null;

  return (
    <>
      <TitleSection
        title={title}
        subtitle={subtitle}
        extraLine={
          selectedTag
            ? `Showing "${projects.length}" projects tagged with "${selectedTag}."`
            : ""
        }
        topBorder={true}
      />
      {dividerBefore && <hr />}
      {projects.map((project, index) => (
        <Fragment key={project.name}>
          <Section contentReverse={index % 2 === 0}>
            <MarkdownSection
              name={project.name}
              tagLine={project.subtitle}
              projectPageLink={project.projectPageLink}
              description={project.description}
            >
              <ProjectLinks
                itchLink={project.itchLink}
                githubLink={project.githubLink}
                youtubeLink={project.youtubeLink}
                webpageLinks={project.webpageLinks}
              />
              <ProjectTags projectTags={project.projectTags} />
            </MarkdownSection>
            <ImageDisplay
              imageLocation={project.imageLocation}
              altText={project.altText}
              coverImage={false}
            />
          </Section>
          {index < projects.length - 1 && <hr />}
        </Fragment>
      ))}
    </>
  );
}
