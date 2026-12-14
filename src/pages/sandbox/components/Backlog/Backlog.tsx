import styles from "./Backlog.module.css";
import { useMemo, useState } from "react";
import {
  RiArrowGoBackLine,
  RiCheckboxCircleLine,
  RiDeleteBinLine,
  RiDeleteBin2Line,
} from "@remixicon/react";
import AddItemForm from "./AddItemForm";
import BacklogTable from "./BacklogTable";
import CollapsibleList from "./CollapsibleList";
import { MediumOptionsContext, uniqueMedia } from "./mediumOptions";
import TagFilter from "./TagFilter";
import { BacklogConfigContext } from "./config";
import type { BacklogConfig } from "./config";
import { useBacklog } from "./useBacklog";
import { compareText, hasAllTags } from "./utils";
import type { BacklogItem, RowAction, SortKey, SortState } from "./types";

function compareItems(
  a: BacklogItem,
  b: BacklogItem,
  { key, direction }: SortState,
): number {
  const result =
    key === "yearAdded"
      ? a.yearAdded - b.yearAdded
      : compareText(a[key], b[key]);
  // Break ties by name so the order stays stable.
  const tieBroken = result || compareText(a.name, b.name);
  return direction === "asc" ? tieBroken : -tieBroken;
}

// Newest date first, then by name.
function compareNewest(date: "completedOn" | "deletedOn") {
  return (a: BacklogItem, b: BacklogItem): number =>
    (b[date] ?? "").localeCompare(a[date] ?? "") || compareText(a.name, b.name);
}

// Gives each item a random position, so the list starts shuffled on every visit.
function shuffleRanks(items: BacklogItem[]): Map<string, number> {
  return new Map(items.map((item) => [item.id, Math.random()]));
}

interface BacklogProps {
  config: BacklogConfig;
}

// A sortable, filterable backlog list. Tabs pass a config for their kind of item.
export default function Backlog({ config }: BacklogProps) {
  const {
    items,
    addItem,
    updateItem,
    completeItem,
    restoreItem,
    deleteItem,
    undeleteItem,
    purgeItem,
  } = useBacklog(config.storageKey);
  const { one, many } = config.noun;
  // null means no column is sorted and the list shows in shuffled order.
  const [sort, setSort] = useState<SortState | null>(null);
  const [shuffleRank] = useState(() => shuffleRanks(items));
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const allTags = useMemo(
    () => [...new Set(items.flatMap((item) => item.tags))].sort(),
    [items],
  );

  // Drop selected tags that no item uses anymore.
  const activeTags = useMemo(
    () => selectedTags.filter((t) => allTags.includes(t)),
    [selectedTags, allTags],
  );

  const liveItems = useMemo(
    () => items.filter((item) => !item.deletedOn),
    [items],
  );
  const deletedItems = useMemo(
    () => items.filter((item) => item.deletedOn),
    [items],
  );
  const backlogItems = useMemo(
    () => liveItems.filter((item) => !item.completedOn),
    [liveItems],
  );
  const archivedItems = useMemo(
    () => liveItems.filter((item) => item.completedOn),
    [liveItems],
  );

  // Deleted items don't suggest mediums.
  const media = useMemo(() => uniqueMedia(liveItems), [liveItems]);

  const visibleItems = useMemo(() => {
    // Items added or restored during this visit have no rank yet; newest go first.
    const rank = (item: BacklogItem) =>
      shuffleRank.get(item.id) ?? -items.indexOf(item) - 1;
    return backlogItems
      .filter((item) => hasAllTags(item, activeTags))
      .sort((a, b) => (sort ? compareItems(a, b, sort) : rank(a) - rank(b)));
  }, [items, backlogItems, activeTags, sort, shuffleRank]);

  const visibleArchived = useMemo(
    () =>
      archivedItems
        .filter((item) => hasAllTags(item, activeTags))
        .sort(compareNewest("completedOn")),
    [archivedItems, activeTags],
  );

  const visibleDeleted = useMemo(
    () =>
      deletedItems
        .filter((item) => hasAllTags(item, activeTags))
        .sort(compareNewest("deletedOn")),
    [deletedItems, activeTags],
  );

  const handleSort = (key: SortKey) => {
    setSort((prev) =>
      prev?.key === key
        ? { key, direction: prev.direction === "asc" ? "desc" : "asc" }
        : { key, direction: "asc" },
    );
  };

  const completeAction: RowAction = {
    icon: RiCheckboxCircleLine,
    title: "Mark complete",
    label: (item) => `Mark ${item.name} complete`,
    onClick: completeItem,
  };
  const restoreAction: RowAction = {
    icon: RiArrowGoBackLine,
    title: "Move back to backlog",
    label: (item) => `Move ${item.name} back to the backlog`,
    onClick: restoreItem,
  };
  const deleteAction: RowAction = {
    icon: RiDeleteBinLine,
    title: "Delete",
    label: (item) => `Delete ${item.name}`,
    onClick: deleteItem,
  };
  const undeleteAction: RowAction = {
    icon: RiArrowGoBackLine,
    title: "Restore",
    label: (item) => `Restore ${item.name}`,
    onClick: undeleteItem,
  };
  const purgeAction: RowAction = {
    icon: RiDeleteBin2Line,
    title: "Delete forever",
    label: (item) => `Delete ${item.name} forever`,
    onClick: purgeItem,
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  return (
    <BacklogConfigContext.Provider value={config}>
      <MediumOptionsContext.Provider value={media}>
        <section className={styles.tool}>
          <AddItemForm onAdd={addItem} />
          <TagFilter
            allTags={allTags}
            selected={activeTags}
            onToggle={toggleTag}
            onClear={() => setSelectedTags([])}
          />
          {backlogItems.length === 0 ? (
            <p className={styles.empty}>
              {archivedItems.length === 0
                ? `Your backlog is empty. Add a ${one} above.`
                : `Nothing left in your backlog. Add a ${one} above.`}
            </p>
          ) : (
            <>
              <p className={styles.count}>
                {visibleItems.length === backlogItems.length
                  ? `${backlogItems.length} ${backlogItems.length === 1 ? one : many}`
                  : `${visibleItems.length} of ${backlogItems.length} ${many}`}
              </p>
              <BacklogTable
                items={visibleItems}
                sort={sort}
                onSort={handleSort}
                onUpdate={updateItem}
                yearField="yearAdded"
                statusAction={completeAction}
                removeAction={deleteAction}
              />
            </>
          )}
          <CollapsibleList
            title="Archive"
            items={visibleArchived}
            total={archivedItems.length}
            yearField="completedYear"
            statusAction={restoreAction}
            removeAction={deleteAction}
            emptyMessage={`No completed ${many} match the filter.`}
            onUpdate={updateItem}
          />
          <CollapsibleList
            title="Deleted"
            items={visibleDeleted}
            total={deletedItems.length}
            yearField="yearAdded"
            statusAction={undeleteAction}
            removeAction={purgeAction}
            emptyMessage={`No deleted ${many} match the filter.`}
            onUpdate={updateItem}
          />
          <p className={styles.label}>
            Everything is stored locally on the browser.
          </p>
        </section>
      </MediumOptionsContext.Provider>
    </BacklogConfigContext.Provider>
  );
}
