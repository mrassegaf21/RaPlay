import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export function MainLayout() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content container">
        <Outlet />
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <p>
            <strong>RaPlay</strong> etalase produk pilihan untuk kebutuhan sehari-hari.
          </p>
          <p className="footer-note">M. Radit Assegaf</p>
        </div>
      </footer>
    </div>
  );
}

export default MainLayout;