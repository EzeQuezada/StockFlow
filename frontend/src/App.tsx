import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./layouts/Layout";
import Login from "./features/Login";
import Dashboard from "./features/Dashboard";
import Products from "./features/Products";
import Movements from "./features/Movements";
import Reports from "./features/Reports";
import Administration from "./features/Administration";
import { Header, Empty } from "./components/ui";
import { useSession } from "./store/session";
export default function App() {
  const session = useSession((s) => s.session);
  
  const theme = useTheme((state) => state.theme);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={session ? <Layout /> : <Navigate to="/login" replace />}>
        <Route index element={<Dashboard />} />
        <Route path="inventory/products" element={<Products />} />
        <Route path="inventory/movements" element={<Movements />} />
        <Route path="administration" element={<Administration />} />
        <Route path="reports" element={<Reports />} />
        <Route
          path="sales"
          element={
            <>
              <Header
                title="Ventas"
                description="Módulo en process va conectado con registro."
              />
              <Empty>
                Fuera del alcance de este MVP. Las salidas operativas se
                registran en Movimientos.
              </Empty>
            </>
          }
        />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
import { useLayoutEffect } from "react";
import { useTheme } from "./store/theme";
