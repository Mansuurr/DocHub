import { Outlet, Link } from "react-router-dom";

export function MainLayout() {
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 border-r p-4">
        <h2 className="text-xl font-bold mb-6">DocFlow</h2>

        <nav className="flex flex-col gap-3">
            <Link to="/">Home</Link>
            <Link to="/documents"> Documents </Link>
            <Link to="/documents/create"> Create Document </Link>
            <Link to="/admin"> Admin </Link>
        </nav>
      </aside>
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}