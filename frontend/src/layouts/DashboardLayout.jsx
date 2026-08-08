import Sidebar from "../components/sidebar.jsx";
import Topbar from "../components/Topbar";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-slate-50">

      <Sidebar />

      <div className="flex-1">

        <Topbar />

        <main className="app-main p-5 sm:p-8">
          {children}
        </main>

      </div>

    </div>
  );
}
