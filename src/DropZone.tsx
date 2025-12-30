import { useDrop } from "dnd-library";

type Card = {
  id: number;
  title: string;
};

export function DropZone() {
  const [, dropRef] = useDrop<Card>({
    accept: "CARD",
    onDrop: (item) => {
      console.log("Dropped item:", item);
    },
  });

  return (
    <div
      ref={dropRef}
      style={{
        height: 150,
        border: "2px dashed #666",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      Drop Here
    </div>
  );
}
