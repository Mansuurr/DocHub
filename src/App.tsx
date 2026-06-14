import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MainLayout } from "./shared/layouts/MainLayout";
import { DocumentsPage } from "./pages/DocumentsPage";
import { CreateDocumentPage } from "./pages/CreateDocumentPage";

function HomePage() {
  return (
    <>
      <h1 className="text-3xl font-bold">DocFlow</h1>
      <p className="mt-4">Система электронного документооборота</p>
    </>
  );
}

function AdminPage() {
  return <h1>Admin</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/documents" element={<DocumentsPage />} />
          <Route path="/documents/create" element={<CreateDocumentPage />}/>
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/documents" element={<DocumentsPage />}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;