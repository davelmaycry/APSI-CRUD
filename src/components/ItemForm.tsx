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
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
      <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" required />
      <button type="submit">{initialData ? "Update" : "Create"}</button>
    </form>
  );
}
