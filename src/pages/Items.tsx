import { useEffect, useState } from "react";
import ItemForm from "../components/ItemForm";
import ItemList from "../components/ItemList";
import type { Item } from "../types";
import type { MouseEvent } from "react";

interface Props {
  onLogout?: () => void;
}

export default function Items({ onLogout }: Props) {
  const [items, setItems] = useState<Item[]>([]);
  const [editingItem, setEditingItem] = useState<Item | null>(null);

  const fetchItems = () => {
    const storedItems = localStorage.getItem('items');
    if (storedItems) {
      setItems(JSON.parse(storedItems));
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleCreateOrUpdate = (item: Item) => {
    if (editingItem?.id) {
      // Update existing item
      const updatedItems = items.map(i => i.id === editingItem.id ? { ...item, id: editingItem.id } : i);
      setItems(updatedItems);
      localStorage.setItem('items', JSON.stringify(updatedItems));
      setEditingItem(null);
    } else {
      // Create new item
      const newItem = { ...item, id: Date.now() };
      const updatedItems = [...items, newItem];
      setItems(updatedItems);
      localStorage.setItem('items', JSON.stringify(updatedItems));
    }
  };

  const handleEdit = (item: Item) => setEditingItem(item);

  const handleDelete = (id: number) => {
    const updatedItems = items.filter(item => item.id !== id);
    setItems(updatedItems);
    localStorage.setItem('items', JSON.stringify(updatedItems));
  };

  const handleLogoutClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (onLogout) onLogout();
  };

  return (
    <div className="items-container">
      <div className="items-header">
        <h2>My Items</h2>
        <button onClick={handleLogoutClick} className="btn-danger btn-small">
          Logout
        </button>
      </div>
      <ItemForm initialData={editingItem} onSubmit={handleCreateOrUpdate} />
      <ItemList items={items} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}
