import type { BlockAvatarId } from "@winkfold/avatars/blocks";

export interface ProjectAvatarConfig {
  id: BlockAvatarId;
  colors: readonly string[];
}

export const AUTHOR_AVATAR: BlockAvatarId = "blocks/mischievous-plot";
export const AUTHOR_COLORS = ["#FA167F"] as const;

export const NOT_FOUND_AVATAR: ProjectAvatarConfig = {
  id: "blocks/existential-void",
  colors: ["#52525B"],
};

export const PROJECT_AVATARS: Record<string, ProjectAvatarConfig> = {
  pulse: { id: "blocks/bright-eyed", colors: ["#18181B"] },
  hunter: { id: "blocks/suspicious-glare", colors: ["#2563EB"] },
  astronomical: { id: "blocks/starry-beam", colors: ["#D97706"] },
  civic: { id: "blocks/thoughtful-hm", colors: ["#059669"] },
  melody: { id: "blocks/sunny-grin", colors: ["#7C3AED"] },
};

export const AVATAR_GROUP_ITEMS = [
  { name: "Tushal Anand", avatar: AUTHOR_AVATAR, colors: AUTHOR_COLORS },
  { name: "Pulse", avatar: PROJECT_AVATARS.pulse.id, colors: PROJECT_AVATARS.pulse.colors },
  { name: "Hunter", avatar: PROJECT_AVATARS.hunter.id, colors: PROJECT_AVATARS.hunter.colors },
  {
    name: "Astronomical",
    avatar: PROJECT_AVATARS.astronomical.id,
    colors: PROJECT_AVATARS.astronomical.colors,
  },
  { name: "Melody", avatar: PROJECT_AVATARS.melody.id, colors: PROJECT_AVATARS.melody.colors },
];
