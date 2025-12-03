import { Outlet } from "react-router";

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="p-4">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
