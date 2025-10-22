import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/axios";
import { useAuthStore } from "../store/auth";
import PhotoList, { type Photo } from "../components/PhotoList";

export default function Home() {
    const navigate = useNavigate();
    const email = useAuthStore((s) => s.email);
    const logout = useAuthStore((s) => s.logout);

    const [photos, setPhotos] = useState<Photo[]>([]);
    const [loading, setLoading] = useState(true);
    const [q, setQ] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.get<Photo[]>("/photos", { params: { _limit: 2000 } });
                setPhotos(res.data);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const filtered = useMemo(() => {
        const term = q.trim().toLowerCase();
        if (!term) return photos;
        return photos.filter((p) => p.title.toLowerCase().includes(term));
    }, [q, photos]);

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <div className="app-shell">
            <header className="header">
                <h1>Home — Fotos (2000)</h1>
                <button onClick={handleLogout}>Logout</button>
            </header>

            <main className="container">
                <div className="card">
                    <div className="toolbar">
                        <input
                            className="input search"
                            placeholder="Buscar por título..."
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                        />
                        <div className="stats">
                            Sesión: <b>{email}</b> — Mostrando <b>{filtered.length}</b> ítems
                            {q ? " (filtrados)" : ""}
                        </div>
                    </div>

                    {loading ? (
                        <p>Cargando 2000 elementos...</p>
                    ) : (
                        <PhotoList items={filtered} />
                    )}
                </div>
            </main>
        </div>
    );
}
