import { Outlet } from "react-router";

const AdminLayout = () => {
  return (
    <div className="min-h-screen">
      <div className="p-4">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
