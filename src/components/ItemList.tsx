import type { Item } from "../types";

interface Props {
  items: Item[];
  onEdit: (item: Item) => void;
  onDelete: (id: number) => void;
}

export default function ItemList({ items, onEdit, onDelete }: Props) {
  return (
    <ul className="items-list">
      {items.map((item) => (
        <li key={item.id} className="item">
          <div className="item-content">
            <div className="item-name">{item.name}</div>
            <div className="item-description">{item.description}</div>
          </div>
          <div className="item-actions">
            <button 
              onClick={() => onEdit(item)} 
              className="btn-secondary btn-small"
            >
              Edit
            </button>
            <button 
              onClick={() => item.id && onDelete(item.id)} 
              className="btn-danger btn-small"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
