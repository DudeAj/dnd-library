import { useDrag, useDrop } from "dnd-library";

type Item = {
  id: number;
  text: string;
};

type Props = {
  item: Item;
  onMove: (draggedId: number, targetId: number) => void;
};

export function SortableRow({ item, onMove }: Props) {
  const [, dragRef] = useDrag<Item>({
    type: "ROW",
    item,
  });

  const [, dropRef] = useDrop<Item>({
    accept: "ROW",
    onDrop: (dragged) => {
      if (dragged.id !== item.id) {
        onMove(dragged.id, item.id);
      }
    },
  });

  return (
    <div
      ref={(node) => {
        dragRef(node);
        dropRef(node);
      }}
      style={{
        padding: 8,
        border: "1px solid #ddd",
        cursor: "grab",
        background: "#fff",
        color:'#000'
      }}
    >
      {item.text}
    </div>
  );
}
