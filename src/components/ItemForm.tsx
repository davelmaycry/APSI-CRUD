import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import type { Item } from "../types";

interface Props {
  initialData?: Item | null;
  onSubmit: (item: Item) => void;
}

export default function ItemForm({ initialData, onSubmit }: Props) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setDescription(initialData.description);
    }
  }, [initialData]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit({ name, description });
    setName("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="item-form">
      <div className="form-row">
        <div className="form-group">
          <input 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            placeholder="Item name" 
            required 
          />
        </div>
        <div className="form-group">
          <input 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            placeholder="Description" 
            required 
          />
        </div>
      </div>
      <button type="submit" className="btn-primary">
        {initialData ? "Update Item" : "Add Item"}
      </button>
    </form>
  );
}
