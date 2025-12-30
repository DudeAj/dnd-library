import { useState } from "react";
import { SortableRow } from "./SortableRow";

type Item = {
  id: number;
  text: string;
};

export function SortableList() {
  const [items, setItems] = useState<Item[]>([
    { id: 1, text: "Item A" },
    { id: 2, text: "Item B" },
    { id: 3, text: "Item C" },
  ]);

  const moveItem = (fromId: number, toId: number) => {
    setItems((prev) => {
      const fromIndex = prev.findIndex((i) => i.id === fromId);
      const toIndex = prev.findIndex((i) => i.id === toId);

      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);

      return next;
    });
  };

  return (
    <div style={{ width: 200 }}>
      {items.map((item) => (
        <SortableRow
          key={item.id}
          item={item}
          onMove={moveItem}
        />
      ))}
    </div>
  );
}
