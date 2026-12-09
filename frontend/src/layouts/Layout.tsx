import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import {
  Boxes,
  LayoutDashboard,
  Users,
  Warehouse,
  ShoppingCart,
  ChartNoAxesColumn,
  ChevronDown,
  Menu,
  LogOut,
  X,
  PanelLeftClose,
} from "lucide-react";
import { useSession } from "../store/session";
import { useTheme } from "../store/theme";
import { isDemo } from "../services/api";
import ThemeToggle from "../components/ThemeToggle";
export function Brand() {
  return (
    <div className="brand">
      <span className="brand-icon">
        <Boxes size={23} />
      </span>
      <div>
        Stock<span>Flow</span>
        <small>INDUSTRIAL</small>
      </div>
    </div>
  );
}
export default function Layout() {
  const [mobile, setMobile] = useState(false),
    [expanded, setExpanded] = useState(true);
  const { pathname } = useLocation();
  const session = useSession((s) => s.session)!;
  const setSession = useSession((s) => s.setSession);
  const client = useQueryClient();
  const close = () => setMobile(false);
  return (
    <div className="app-shell">
      <button
        aria-label="Cerrar navegación"
        onClick={close}
        className={`overlay ${mobile ? "visible" : ""}`}
      />
      <aside className={`sidebar ${mobile ? "open" : ""}`}>
        <Brand />
        <button
          className="mobile-close icon-btn"
          aria-label="Cerrar menú"
          onClick={close}
        >
          <X />
        </button>
        <p className="nav-label">ESPACIO DE TRABAJO</p>
        <nav>
          <NavLink to="/" end onClick={close}>
            <LayoutDashboard />
            Dashboard
          </NavLink>
          <NavLink to="/administration" onClick={close}>
            <Users />
            Administración
          </NavLink>
          <button
            className={`nav-group ${pathname.startsWith("/inventory") ? "section-active" : ""}`}
            onClick={() => setExpanded(!expanded)}
          >
            <Warehouse />
            Inventario
            <ChevronDown className={expanded ? "chevron rotate" : "chevron"} />
          </button>
          {expanded && (
            <div className="subnav">
              <NavLink to="/inventory/products" onClick={close}>
                Productos
              </NavLink>
              <NavLink to="/inventory/movements" onClick={close}>
                Movimientos
              </NavLink>
            </div>
          )}
          <NavLink to="/sales" onClick={close}>
            <ShoppingCart />
            Ventas <span className="soon">Fase 2</span>
          </NavLink>
          <NavLink to="/reports" onClick={close}>
            <ChartNoAxesColumn />
            Reportes
          </NavLink>
        </nav>
        <div className="sidebar-bottom">
          <div className="workspace">
            <span className="dot" />{" "}
            {isDemo ? "Entorno de demostración" : "Conectado a la API"}
          </div>
          <button
            className="logout"
            onClick={() => {
              setSession(null);
              client.clear();
            }}
          >
            <LogOut size={18} /> Cerrar sesión
          </button>
          <small>StockFlow · MVP 0.1</small>
        </div>
      </aside>
      <div className="main-shell">
        <header className="topbar">
          <button
            aria-label="Abrir navegación"
            onClick={() => setMobile(true)}
            className="mobile-menu icon-btn"
          >
            <Menu />
          </button>
          <div className="breadcrumb">
            <PanelLeftClose size={17} /> StockFlow <span>/</span> Operaciones
          </div>
          <div className="top-user">
            <ThemeToggle />

            <span className="avatar">{session.user.name[0]}</span>

            <div>
              <strong>{session.user.name}</strong>
              <small>
                {session.user.role === "ADMIN" ? "Administrador" : "Operador"}
              </small>
            </div>
          </div>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
