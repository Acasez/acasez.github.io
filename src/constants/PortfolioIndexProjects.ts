import type { TagName } from "../types/tags";
import PortfolioDescriptions from "../markdown/PortfolioIndexDescriptions.md?raw";
import { parseMarkdownByHeaders } from "../utils/parseMarkdown";

const descriptionsByProject = parseMarkdownByHeaders(PortfolioDescriptions);

export interface PortfolioProject {
  imageLocation: string;
  altText: string;
  projectTags: TagName[];
  name: string;
  subtitle: string;
  projectPageLink?: string;
  description: string;
  itchLink?: string;
  githubLink?: string;
  youtubeLink?: string;
  webpageLinks?: { url: string; label: string }[];
  hasSubpage?: boolean;
  endorsement?: string;
}

type PortfolioProjectMetadata = Omit<PortfolioProject, "description">;

function addDescriptions(
  projects: PortfolioProjectMetadata[],
): PortfolioProject[] {
  return projects.map((project) => {
    const description = descriptionsByProject[project.name.trim()];
    if (description === undefined) {
      throw new Error(`Missing Markdown description for "${project.name}".`);
    }
    return { ...project, description };
  });
}

const mainProjectMetadata: PortfolioProjectMetadata[] = [
  {
    imageLocation: "images/EdvinsLayeredTooltips/TooltipsInGame.JPG",
    altText: "Example of tooltip",
    projectTags: ["Unity", "C#", "Asset", "Solo"],
    name: "Edvin's Nested Tooltips (2026)",
    subtitle: "Free Unity Asset",
    projectPageLink: "EdvinsNestedTooltips",
    itchLink: "https://acasez.itch.io/edvins-nested-tooltips",
    githubLink: "https://github.com/Acasez/EdvinsLayeredTooltips",
  },
  {
    imageLocation: "images/Amsvartne/Amsvartne.JPG",
    altText: "Image of Amsvartne",
    projectTags: ["Unity", "C#", "Game", "Group", "Level Design"],
    name: "Amsvartne (2024-2025)",
    subtitle: "Atmospheric Puzzle Platformer",
    projectPageLink: "Amsvartne",
    itchLink: "https://corviangames.itch.io/amsvartne",
  },
  {
    imageLocation: "images/MariestadClimateGame/Gameboard in Play.jpg",
    altText: "Image of the board game in play",
    projectTags: ["Board Game", "Professional Project", "Group"],
    name: "Mariestad Climate Board Game (2022-2024)",
    subtitle:
      "Eurogame style board game about city planning and sustainability",
    projectPageLink: "MariestadClimateGame",
    webpageLinks: [
      {
        url: "https://mariestad.se/nyheter/nyhetsarkiv/2024-06-03-klimatspelet-mariestad-bidrar-till-den-grona-omstallningen",
        label: "Municipality Project Page",
      },
    ],
    endorsement: "MariaGustavsson",
  },
  {
    imageLocation: "images/MariestadDigitalAdaptation/MariestadDigital.JPG",
    altText: "Image of the digital game",
    projectTags: ["Unity", "C#", "Game", "Solo"],
    name: "Mariestad Digital Adaptation (2024-2025)",
    subtitle: "Digital Adaptation of the climate board game",
    projectPageLink: "MariestadDigitalAdaptation",
    itchLink: "https://acasez.itch.io/mariestad-climate-game",
  },
  {
    imageLocation: "images/IonGames/IonGameDesignLogo.png",
    altText: "Logo of ION Game Design",
    projectTags: ["Board Game", "Internship", "Group"],
    name: "ION Internship (2024)",
    subtitle: "Internship at ION Games",
    projectPageLink: "IonInternship",
    webpageLinks: [
      {
        url: "https://iongamedesign.com",
        label: "ION Game Design Home Page",
      },
    ],
  },
  {
    imageLocation: "images/HighFrontier/MoveBurn.jpg",
    altText: "Screenshot of the tutorial",
    projectTags: ["Game", "Internship", "Group", "Unity", "C#"],
    name: "High Frontier Tutorial (2025)",
    subtitle: "Tutorial for the digital adaptation of the board game",
    projectPageLink: "HighFrontierTutorial",
  },
  {
    imageLocation: "images/Kastorix/Maps/Kastorix.jpg",
    altText: "Kastorix World Map",
    projectTags: ["TTRPG", "React", "Solo", "Website", "Typescript", "Python"],
    name: "Kastorix (2023-)",
    subtitle: "Fantasy TTRPG",
    projectPageLink: "Kastorix",
    webpageLinks: [
      {
        url: "https://acasez.github.io/Kastorix/RPG%20Overview",
        label: "TTRPG Home Page",
      },
      {
        url: "https://acasez.github.io/Kastorix/InteractivePages/CharactherSheet.html",
        label: "Character Sheet",
      },
    ],
  },
  {
    imageLocation: "images/CityState/CityState.jpg",
    altText: "Screenshot of the game during play",
    projectTags: ["Game", "Solo", "Unity", "C#"],
    name: "City State (2022)",
    subtitle: "Turn Based City Builder",
    projectPageLink: "CityState",
    itchLink: "https://acasez.itch.io/city-state",
  },
  {
    imageLocation: "images/ToHelAndBack/axeattack.jpg",
    altText:
      "Screenshot of the game during play, showing the main character Sif attacking enemies",
    projectTags: ["Game", "Group", "Unity", "Level Design"],
    name: "To Hel and Back (2021-2022)",
    subtitle: "Norse mythology inspired hack and slash roguelike",
    projectPageLink: "ToHelAndBack",
    itchLink: "https://acasez.itch.io/to-hel-and-back",
    youtubeLink: "https://www.youtube.com/watch?v=7FwxtrYJtMs",
  },
];

const gameDraftMetadata: PortfolioProjectMetadata[] = [
  {
    imageLocation: "images/LandOfTheArcane/EarlyCivicTree.jpg",
    altText: "Image of the civic tree draft",
    projectTags: ["Game Concept", "Solo"],
    name: "Land of the Arcane (2019-2021)",
    subtitle: "Fantasy/Magitech 4X",
    projectPageLink: "LandOfTheArcane",
  },
];

const modMetadata: PortfolioProjectMetadata[] = [
  {
    imageLocation: "images/others/SnapPage2.JPG",
    altText:
      "Image of the page showing the search and filter tools, as well as the card for Hawks",
    projectTags: ["Mod", "Solo"],
    name: "My Hero Snap (2025-2026)",
    subtitle: "A collection of card ideas",
    projectPageLink: "MyHeroSnap",
  },
  {
    imageLocation: "images/AOW4/TomeOfSpirits.png",
    altText: "Tome cover for the Tome of Spirits",
    projectTags: ["Mod", "Solo"],
    name: "Age of Wonders 4 Tomes (2024-2026)",
    subtitle: "A collection of tomes",
    projectPageLink: "AOW4Tomes",
  },
];

const smallProjectMetadata: PortfolioProjectMetadata[] = [
  {
    imageLocation: "images/others/BoomerangEnd.JPG",
    altText: "Screenshot of the end of the game",
    projectTags: ["React", "Typescript", "Game", "Bun"],
    name: "Boomerang Australia Digital (2026) ",
    subtitle: "Adaptation of board game",
    githubLink: "https://github.com/Acasez/Boomerang-Austrailia",
    hasSubpage: false,
  },
  {
    imageLocation: "images/LMS/Courses.JPG",
    altText: "Image of the teacher courses view on the website",
    projectTags: ["React", "Typescript", "SQL", "C#", "Group", "Website"],
    name: "Learning Platform Website (2026)",
    subtitle: "Learning platform website",
    githubLink: "https://github.com/Acasez/Lexicon_Project_Assignment",
    hasSubpage: false,
  },
  {
    imageLocation: "images/others/WhoWouldWinPage.png",
    altText: "Image of the website",
    projectTags: ["React", "Typescript", "Solo", "Website"],
    name: "Who Would Win (2026)",
    subtitle: "React Website to rank characters",
    githubLink: "https://github.com/Acasez/would-would-win",
    webpageLinks: [
      {
        url: "https://acasez.github.io/would-would-win/",
        label: "Website page",
      },
    ],
    hasSubpage: false,
  },
  {
    imageLocation: "images/Avalonia Garage/ParkedVehicles2.JPG",
    altText: "Image of the program displaying 6 different vehicles parked",
    projectTags: ["Avalonia", "C#", "Solo"],
    name: "Avalonia Garage (2026)",
    subtitle: "C# Project",
    githubLink: "https://github.com/Acasez/Garage-With-Avalonia-UI",
    hasSubpage: false,
  },
  {
    imageLocation: "images/Wizard's Legacy/HalfwayToInventory.JPG",
    altText: "Screenshot of the game, displaying different produced potions",
    projectTags: ["Game", "C#", "Unity", "Solo"],
    name: "Wizards Legacy (2025)",
    subtitle: 'Turn based "Wizard Life Sim"',
    hasSubpage: false,
  },
  {
    imageLocation: "images/others/Skulltap.JPG",
    altText:
      "Screenshot of the game, displaying the combat menu against a spider monster",
    projectTags: ["Game", "Unreal", "Group"],
    name: "Dungeon of Dice (2024)",
    subtitle: "Dice-based tactical rouge-like",
    hasSubpage: false,
  },
  {
    imageLocation: "images/CityState/Exploring.jpg",
    altText: "Screenshot of the game during play",
    projectTags: ["Game", "Solo", "Unity", "C#"],
    name: "City Builder Projects (2022-2024)",
    subtitle: "Turn Based City Builders",
    hasSubpage: false,
  },
  {
    imageLocation: "images/others/RuinsOFMagicGif.gif",
    altText:
      "Gif of the game, showing the player character using a magical rift to power a crystal and burning some crates",
    projectTags: ["Game", "C#", "Unity", "Solo"],
    name: "Ruins of Magic (2022)",
    subtitle: "Fantasy Puzzle Platformer",
    itchLink: "https://acasez.itch.io/ruins-of-magic",
    hasSubpage: false,
  },
  {
    imageLocation: "images/others/Abyss Final 2.JPG",
    altText:
      "Screenshot of the game, showing a battle where a gunner deciding who to shoot",
    projectTags: ["Game", "Unreal", "Group", "Level Design"],
    name: "Abyss Tactics (2018-2019)",
    subtitle: "Fantasy Napoleonic Turn Based Tactics",
    itchLink: "https://acasez.itch.io/abyss",
    hasSubpage: false,
  },
];

export const mainProjects = addDescriptions(mainProjectMetadata);
export const gameDrafts = addDescriptions(gameDraftMetadata);
export const mods = addDescriptions(modMetadata);
export const smallProjects = addDescriptions(smallProjectMetadata);
