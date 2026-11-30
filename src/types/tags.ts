import type { TagGroup, TagName } from "../constants/TagGroups";

export type { TagGroup, TagName } from "../constants/TagGroups";

export type Tag = {
  name: TagName;
  tagGroup: TagGroup;
  colorClass: string;
};
