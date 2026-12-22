export const tagGroups = [
  {
    title: "Programming Languages",
    tags: [
      { name: "C#", colorClass: "bg-[#68217a] text-white" },
      /*  { name: "Javascript", colorClass: "bg-[#f7df1e] text-[#333]" }, */
      { name: "Typescript", colorClass: "bg-[#f7df1e] text-[#333]" },
      { name: "Python", colorClass: "bg-[#306998] text-white" },
      /* { name: "SQLite", colorClass: "bg-[#003840] text-white" }, */
      { name: "SQL", colorClass: "bg-[#359088] text-white" },
    ],
  },
  {
    title: "Game Engines & Frameworks",
    tags: [
      { name: "Unity", colorClass: "bg-[#4185f4] text-white" },
      { name: "Unreal", colorClass: "bg-[#222] text-white" },
      { name: "React", colorClass: "bg-[#027fa5] text-white" },
      { name: "Avalonia", colorClass: "bg-[#2c3e50] text-white" },
      { name: "Bun", colorClass: "bg-[#fbf0df] text-[#333]" },
    ],
  },
  {
    title: "Project Types",
    tags: [
      { name: "Game", colorClass: "bg-[#e74c3c] text-white" },
      { name: "Asset", colorClass: "bg-[#3498db] text-white" },
      { name: "Board Game", colorClass: "bg-[#2ecc71] text-white" },
      { name: "TTRPG", colorClass: "bg-[#9b59b6] text-white" },
      { name: "Website", colorClass: "bg-[#1abc9c] text-white" },
      { name: "Level Design", colorClass: "bg-[#f39c12] text-white" },
      { name: "Game Concept", colorClass: "bg-[#34495e] text-white" },
      { name: "Mod", colorClass: "bg-[#19473a] text-white" },
    ],
  },
  {
    title: "Project Scope",
    tags: [
      { name: "Solo", colorClass: "bg-[#e67e22] text-white" },
      { name: "Group", colorClass: "bg-[#f1c40f] text-[#333]" },
      {
        name: "Professional Project",
        colorClass: "bg-[#16a085] text-white",
      },
      { name: "Internship", colorClass: "bg-[#27ae60] text-white" },
    ],
  },
] as const satisfies readonly {
  title: string;
  tags: readonly { name: string; colorClass: string }[];
}[];

export type TagGroup = (typeof tagGroups)[number]["title"];
export type TagName = (typeof tagGroups)[number]["tags"][number]["name"];

export function getTagColorClass(tagName: TagName): string {
  for (const group of tagGroups) {
    const tag = group.tags.find(({ name }) => name === tagName);
    if (tag) return tag.colorClass;
  }

  throw new Error(`No color class configured for tag "${tagName}"`);
}
