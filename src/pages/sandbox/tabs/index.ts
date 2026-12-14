import type { ComponentType } from "react";
import type { ToolId } from "../toolList";
import FontCompare from "./FontCompare/FontCompare";
import GameBacklog from "./GameBacklog/GameBacklog";
import BookBacklog from "./BookBacklog/BookBacklog";
import ArtGallery from "./ArtGallery/ArtGallery";
import TicTacToe from "./TicTacToe/TicTacToe";

// Each tool in ../toolList needs a component here.
export const toolComponents: Record<ToolId, ComponentType> = {
  "font-compare": FontCompare,
  "game-backlog": GameBacklog,
  "book-backlog": BookBacklog,
  "art-gallery": ArtGallery,
  "tic-tac-toe": TicTacToe,
};
