import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/auth";

export default function PrivateRoute() {
  const isAuthed = useAuthStore((s) => Boolean(s.token));
  return isAuthed ? <Outlet /> : <Navigate to="/login" replace />;
}
