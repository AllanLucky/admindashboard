import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

const Layout = () => {
  return (
    <div className="flex flex-col md:flex-row bg-neutral-100 min-h-screen w-screen overflow-hidden">

      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen">
        <Header />

        {/* Page content */}
        <div className="p-4 flex-1 overflow-auto">
          <Outlet /> {/* This renders the child routes */}
        </div>
      </div>
    </div>
  );
};

export default Layout;

