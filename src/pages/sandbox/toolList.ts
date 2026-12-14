// The sandbox's tools: ids and labels only, so the NavBar can list them without
// pulling the tools themselves out of the lazily loaded sandbox bundle.
// Add a new tool here, then give it a component in ./tabs/index.ts.
// Set hidden: true to take a tool out of the menu and make ?tool= ignore it.
type ToolInfo = { id: string; label: string; hidden?: boolean };

export const toolList: readonly ToolInfo[] = [
  { id: "font-compare", label: "Font Compare" },
  { id: "game-backlog", label: "Game Backlog" },
  { id: "book-backlog", label: "Book Backlog" },
  { id: "art-gallery", label: "Art Gallery" },
  { id: "tic-tac-toe", label: "Tic-Tac-Toe", hidden: true },
];

export type ToolId = (typeof toolList)[number]["id"];

// The tool shown when the ?tool= param doesn't name a shown one.
export const defaultToolId: ToolId = "font-compare";

export const isToolId = (id: string | null): id is ToolId =>
  toolList.some((t) => t.id === id);
