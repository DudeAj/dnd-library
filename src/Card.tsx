import { useDrag } from "dnd-library";

type Card = {
  id: number;
  title: string;
};

export function Card() {
  const [{ isDragging }, dragRef] = useDrag<Card>({
    type: "CARD",
    item: { id: 1, title: "My Task" },
  });

  return (
    <div
      ref={dragRef}
      style={{
        padding: 12,
        border: "1px solid #ccc",
        background: isDragging ? "#eee" : "#fff",
        cursor: "grab",
      }}
    >
      Drag Me
    </div>
  );
}
