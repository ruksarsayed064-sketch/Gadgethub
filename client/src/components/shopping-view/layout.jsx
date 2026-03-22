import { Outlet } from "react-router-dom";
import ShoppingHeader from "./header";
import ShoppingFooter from "./footer";

export default function ShoppingLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <ShoppingHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <ShoppingFooter />
    </div>
  );
}