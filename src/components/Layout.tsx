import { Outlet } from "react-router-dom";
import Header from "./Header";

const Layout = () => {
  return (
    <>
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="coin-list">
            <Outlet />
        </div>
      </main>
    </>
  );
}

export default Layout   