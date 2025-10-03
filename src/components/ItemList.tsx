import type { Item } from "../types";

interface Props {
  items: Item[];
  onEdit: (item: Item) => void;
  onDelete: (id: number) => void;
}

export default function ItemList({ items, onEdit, onDelete }: Props) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.name} - {item.description}{" "}
          <button onClick={() => onEdit(item)}>Edit</button>
          <button onClick={() => item.id && onDelete(item.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
