import { useEffect, useState } from "react";
import { supabase } from "../api/supabaseClient";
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

  const fetchItems = async () => {
    const { data, error } = await supabase.from("items").select("*");
    console.log("Fetch items:", { data, error });
    if (data) setItems(data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleCreateOrUpdate = async (item: Item) => {
    if (editingItem?.id) {
      const { data, error } = await supabase.from("items").update(item).eq("id", editingItem.id);
      console.log("Update item:", { data, error });
      setEditingItem(null);
    } else {
      const { data, error } = await supabase.from("items").insert([item]);
      console.log("Create item:", { data, error });
    }
    fetchItems();
  };

  const handleEdit = (item: Item) => setEditingItem(item);

  const handleDelete = async (id: number) => {
    const { data, error } = await supabase.from("items").delete().eq("id", id);
    console.log("Delete item:", { data, error });
    fetchItems();
  };

  const handleLogoutClick = async (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    await supabase.auth.signOut();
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
