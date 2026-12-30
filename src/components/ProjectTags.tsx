import { getTagColorClass } from "../constants/TagGroups";
import type { TagName } from "../types/tags";

interface TagProps {
  projectTags?: TagName[];
  selectedTag?: TagName | null;
}

const tagClasses =
  "inline-flex items-center rounded-full border-0 px-4 py-2 text-sm font-medium uppercase tracking-wide shadow-md transition-all duration-200";

export default function ProjectTags({ projectTags, selectedTag }: TagProps) {
  if (!projectTags) return null;

  return (
    <div className="flex max-w-full flex-wrap justify-center gap-1.5 rounded-2xl bg-blue-300 p-3 w-fit self-center">
      {projectTags.map((tag) => (
        <div
          key={tag}
          className={`${tagClasses} ${getTagColorClass(tag)} ${
            selectedTag === tag
              ? "bg-[greenyellow] ring-2 ring-white shadow-lg scale-105"
              : ""
          }`}
        >
          {tag}
        </div>
      ))}
    </div>
  );
}
