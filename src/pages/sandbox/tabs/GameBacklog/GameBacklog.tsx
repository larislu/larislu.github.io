import { Backlog, type BacklogConfig } from "../../components/Backlog";

const config: BacklogConfig = {
  title: "Game Backlog",
  storageKey: "game-backlog",
  mediumLabel: "Platform",
  mediumPlaceholder: "Switch, PS5...",
  tagsPlaceholder: "rpg, roguelike...",
  noun: { one: "game", many: "games" },
};

export default function GameBacklog() {
  return <Backlog config={config} />;
}
