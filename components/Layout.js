import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Layout({ children }) {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 mr-64">
        <Topbar />

        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
}