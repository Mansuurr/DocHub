import { useDocumentStore } from "../store/documentStore";


export function DocumentsPage() {
  const documents = useDocumentStore(
    (state) => state.documents
  );

  const removeDocument = useDocumentStore(
    (state) => state.removeDocument
  );

  function getStatusText(status: string) {
  switch (status) {
    case "draft":
      return "Черновик";

    case "pending":
      return "На согласовании";

    case "approved":
      return "Одобрен";

    default:
      return status;
  }
}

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
  Статус: {getStatusText(document.status)}
</p>

    <p>
      Создан: {document.createdAt}
    </p>

    <button
      onClick={() => removeDocument(document.id)}
      className="mt-2 border px-3 py-1 rounded"
    >
      Удалить
    </button>

  </div>
))}
</div>
    </div>
  );
}