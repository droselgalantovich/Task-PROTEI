import { Outlet } from "react-router-dom";
import { NavBar } from "./navBar/NavBar";

export const Layout = () => {
  return (
    <div className="min-h-screen">
      <NavBar />
      <main className="">
        <Outlet />
      </main>
    </div>
  );
};
