import { useState, useEffect } from "react";
import './AdminIntaglan.css';


function AdminIngatlanSzerkeszto({ ingatlan, onMentes, onMegse }) {
    const [kategoriak, setKategoriak] = useState([]);
    const [formAdat, setFormAdat] = useState({
        kategoria_id: "",
        leiras: "",
        tehermentes: false,
        ar: 0,
        kepUrl: "",
    });

    useEffect(() => {
        fetch("/api/kategoriak")
            .then(response => response.json())
            .then(adat => setKategoriak(adat))
            .catch(() => setKategoriak([]));
    }, []);

    useEffect(() => {
        if (ingatlan) {
            setFormAdat({
                kategoria_id: ingatlan.kategoriak_id || "",
                leiras: ingatlan.leiras || "",
                tehermentes: Boolean(ingatlan.tehermentes),
                ar: ingatlan.ar || 0,
                kepUrl: ingatlan.kepUrl || "",
            });
        }
    }, [ingatlan]);

    if (!ingatlan) return <p>Válassz ki egy ingatlant.</p>;

    function handleChange(e) {
        const { name, value, type, checked } = e.target;
        setFormAdat(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        onMentes({
            ...formAdat,
            id: ingatlan.id,
        });
    }

    return (
        <div className="admin-ingatlan-container">
            <h3>Ingatlan adatainak szerkesztése</h3>

            <div className="form-blokk">
                <label>Kép URL</label>
                <input
                    type="text"
                    name="kepUrl"
                    value={formAdat.kepUrl}
                    onChange={handleChange}
                />

                {formAdat.kepUrl && (
                    <div style={{ marginTop: "1rem" }}>
                        <img
                            src={`/kepek/${formAdat.kepUrl}`}
                            alt={formAdat.leiras}
                        />
                    </div>
                )}
            </div>

            <form onSubmit={handleSubmit}>
                <div className="form-blokk">
                    <label>Kategória</label>
                    <select
                        name="kategoria_id"
                        value={formAdat.kategoria_id}
                        onChange={handleChange}
                    >
                        <option value="">-- válassz --</option>
                        {kategoriak.map(k => (
                            <option key={k.id} value={k.id}>
                                {k.nev}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-blokk">
                    <label>Leírás</label>
                    <textarea
                        name="leiras"
                        value={formAdat.leiras}
                        onChange={handleChange}
                        rows={3}
                    />
                </div>

                <div className="form-blokk">
                    <label>Ár (Ft)</label>
                    <input
                        type="number"
                        name="ar"
                        value={formAdat.ar}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-blokk">
                    <label>
                        <input
                            type="checkbox"
                            name="tehermentes"
                            checked={formAdat.tehermentes}
                            onChange={handleChange}
                        />
                        Tehermentes
                    </label>
                </div>

                <button type="submit" className="btn-mentes">
                    Mentés
                </button>

                <button
                    type="button"
                    onClick={onMegse}
                    className="btn-vissza"
                >
                    Vissza
                </button>
            </form>

            <div className="footer">
               Kiss Kira Lujza
            </div>
        </div>
    );
}

export default AdminIngatlanSzerkeszto;
