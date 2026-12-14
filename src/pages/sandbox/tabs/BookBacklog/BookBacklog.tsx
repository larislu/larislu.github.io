import { Backlog, type BacklogConfig } from "../../components/Backlog";

const config: BacklogConfig = {
  title: "Book Backlog",
  storageKey: "book-backlog",
  mediumLabel: "Format",
  mediumPlaceholder: "Physical, audiobook...",
  tagsPlaceholder: "fantasy, memoir...",
  noun: { one: "book", many: "books" },
};

export default function BookBacklog() {
  return <Backlog config={config} />;
}
