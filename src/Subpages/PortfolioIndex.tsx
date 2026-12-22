import { useState } from "react";
import HeroSection from "../components/HeroSection";
import TagOverview from "../components/TagOverview";
import {
  gameDrafts,
  mainProjects,
  mods,
  smallProjects,
  type PortfolioProject,
} from "../constants/PortfolioIndexProjects";
import { tagGroups } from "../constants/TagGroups";
import type { TagName } from "../types/tags";
import { ProjectGroup } from "../components/ProjectGroup";

export default function PortfolioIndex() {
  const [selectedTag, setSelectedTag] = useState<TagName | null>(null);

  const filterProjects = (projects: PortfolioProject[]) =>
    selectedTag
      ? projects.filter((project) => project.projectTags.includes(selectedTag))
      : projects;

  const projectGroups = [
    {
      title: "Main Projects",
      subtitle:
        "Some of the projects I've done. Clicking on the titles go to their link",
      projects: filterProjects(mainProjects),
    },
    {
      title: "Game Drafts and Cancelled projects",
      subtitle:
        "For things that aren't finished, but I still have a lot to say about",
      projects: filterProjects(gameDrafts),
      dividerBefore: true,
    },
    {
      title: "Mods and expansion ideas to existing games",
      subtitle: "Content for games that aren't mine",
      projects: filterProjects(mods),
      dividerBefore: true,
    },
    {
      title: "Small Projects",
      subtitle: "Small or old projects. They lack their own subpage",
      projects: filterProjects(smallProjects),
    },
  ];
  const hasProjects = projectGroups.some((group) => group.projects.length > 0);

  return (
    <>
      <HeroSection />
      <TagOverview
        groups={tagGroups}
        selectedTag={selectedTag}
        onTagClick={setSelectedTag}
      />
      {projectGroups.map((group) => (
        <ProjectGroup key={group.title} {...group} selectedTag={selectedTag} />
      ))}
      {!hasProjects && (
        <p className="p-5 text-center">
          No projects found with the tag "{selectedTag}". Try another tag!
        </p>
      )}
    </>
  );
}
