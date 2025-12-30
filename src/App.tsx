import { DndProvider } from "dnd-library";
import { SortableList } from "./components/SortableList";

export default function App() {
  return (
    <DndProvider>
      <SortableList />
    </DndProvider>
  );
}
