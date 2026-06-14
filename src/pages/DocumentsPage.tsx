import { useDocumentStore } from "../store/documentStore";


export function DocumentsPage() {
  const documents = useDocumentStore(
    (state) => state.documents
  );

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">
        Документы
      </h1>

      <div className="space-y-4">
        {documents.map((document) => (
          <div
            key={document.id}
            className="border rounded-lg p-4"
          >
            <h2 className="font-semibold">
              {document.title}
            </h2>

            <p>
              Статус: {document.status}
            </p>

            <p>
              Создан: {document.createdAt}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}