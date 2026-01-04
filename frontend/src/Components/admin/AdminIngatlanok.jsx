import { useContext, useState, useEffect } from "react";
import { IngatlanokContext } from "../../Context/IngatlanokContext";
import "./AdminIngatlanok.css";

function AdminIngatlanok({ onSzerkeszt, onTorol }) {
    const { ingatlanokLista, loading } = useContext(IngatlanokContext);

    const [kategoriak, setKategoriak] = useState([]);
    const [kategoria, setKategoria] = useState("Összes");
    const [szurtLista, setSzurtLista] = useState([]);

    useEffect(() => {
        fetch("/api/kategoriak")
            .then(res => res.json())
            .then(adat => setKategoriak(adat))
            .catch(() => setKategoriak([]));
    }, []);

    useEffect(() => {
        if (kategoria === "Összes") {
            setSzurtLista(ingatlanokLista);
            return;
        }

        if (kategoria === "Egyéb") {
            setSzurtLista(
                ingatlanokLista.filter(
                    i => !kategoriak.find(k => k.id === i.kategoriak_id)
                )
            );
            return;
        }

        const kategoriaObj = kategoriak.find(k => k.nev === kategoria);

        if (kategoriaObj) {
            setSzurtLista(
                ingatlanokLista.filter(
                    i => i.kategoriak_id === kategoriaObj.id
                )
            );
        }
    }, [kategoria, ingatlanokLista, kategoriak]);

    function handleTorol(ingatlan) {
        if (
            window.confirm(
                `Biztosan törlöd ezt az ingatlant?\n\n${ingatlan.leiras}`
            )
        ) {
            onTorol(ingatlan.id);
        }
    }

    if (loading) return <p>Betöltés...</p>;
    if (!ingatlanokLista.length) return <p>Nincs elérhető ingatlan.</p>;

    return (
        <div className="admin-ingatlanok">
            <label>
                Válassz típust:
                <select
                    value={kategoria}
                    onChange={e => setKategoria(e.target.value)}
                >
                    <option value="Összes">Összes</option>

                    {kategoriak.map(k => (
                        <option key={k.id} value={k.nev}>
                            {k.nev}
                        </option>
                    ))}

                    <option value="Egyéb">Egyéb</option>
                </select>
            </label>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Típus</th>
                        <th>Cím</th>
                        <th>Ár</th>
                        <th>Tehermentes</th>
                        <th>Műveletek</th>
                    </tr>
                </thead>
                <tbody>
                    {szurtLista.map(ingatlan => (
                        <tr key={ingatlan.id}>
                            <td>{ingatlan.id}</td>
                            <td>
                                {kategoriak.find(
                                    k => k.id === ingatlan.kategoriak_id
                                )?.nev || "Egyéb"}
                            </td>
                            <td>{ingatlan.leiras}</td>
                            <td>
                                {ingatlan.ar.toLocaleString("hu-HU")} Ft
                            </td>
                            <td>
                                {ingatlan.tehermentes ? "Igen" : "Nem"}
                            </td>
                            <td>
                                <button
                                    onClick={() => onSzerkeszt(ingatlan)}
                                >
                                    Szerkesztés
                                </button>
                                <button
                                    className="torles"
                                    onClick={() => handleTorol(ingatlan)}
                                >
                                    Törlés
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default AdminIngatlanok;
