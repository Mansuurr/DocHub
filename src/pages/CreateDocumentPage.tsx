import { useState } from "react";
import { useDocumentStore } from "../store/documentStore";

export function CreateDocumentPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const addDocument = useDocumentStore((state) => state.addDocument);

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">
        Создать документ
      </h1>

      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Название документа"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 rounded"
        />

        <textarea
          placeholder="Содержимое документа"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="border p-2 rounded min-h-[200px]"
        />

        <button
  onClick={() => {
    addDocument({
      id: crypto.randomUUID(),
      title,
      content,
      status: "draft",
      createdAt: new Date().toISOString(),
    });

    setTitle("");
    setContent("");
  }}
  className="border p-2 rounded"
>
  Создать
</button>
      </div>
    </div>
  );
}