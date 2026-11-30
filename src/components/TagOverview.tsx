import { useState } from "react";
import { tagGroups } from "../constants/TagGroups";
import type { TagName } from "../types/tags";

interface TagGroupProps {
  groups: typeof tagGroups;
  selectedTag?: TagName | null;
  onTagClick?: (tag: TagName | null) => void;
}

const tagClasses =
  "inline-flex cursor-pointer items-center rounded-full border-0 px-4 py-2 text-sm font-medium uppercase tracking-wide shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg";

export default function TagOverview({
  groups,
  selectedTag,
  onTagClick,
}: TagGroupProps) {
  // Initialize displayTags with false (hidden by default)
  const [displayTags, setDisplayTags] = useState<boolean>(false);

  // Function to toggle the tags display
  const toggleTags = () => {
    setDisplayTags(!displayTags);
  };

  return (
    <div className="">
      <div>
        <button
          className="ml-3 mb-1 rounded-2xl bg-amber-100 p-1 px-2"
          onClick={toggleTags}
        >
          {displayTags ? "Hide tag filters" : "Show tag filters"}
        </button>
        {selectedTag && (
          <button
            className={`${tagClasses} bg-[#95a5a6] text-white ring-2 ring-white shadow-lg`}
            onClick={() => onTagClick?.(null)}
          >
            Show All
          </button>
        )}
      </div>

      {displayTags && (
        <div className="flex flex-col gap-2 m-3">
          {groups.map((group, index) => (
            <div key={index} className="flex flex-row align-middle">
              <span className="text-lg m-2">{group.title}:</span>
              <div className="flex flex-row gap-1">
                {group.tags.map((tag) => (
                  <button
                    key={tag.name}
                    className={`${tagClasses} ${tag.colorClass} ${
                      selectedTag === tag.name
                        ? "bg-[greenyellow] ring-2 ring-white shadow-lg scale-105"
                        : ""
                    }`}
                    onClick={() => {
                      onTagClick?.(
                        selectedTag === tag.name ? null : tag.name,
                      );
                    }}
                  >
                    {tag.name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
