import { useContext, useState } from "react";
import { IngatlanokContext } from "../../Context/IngatlanokContext";
import Ingatlan from "./Ingatlan";
import "./Ingatlanok.css";

export default function Ingatlanok() {
    const {
        ingatlanokLista,
        loading,
        kategoriak,
        getIngatlanok,
        getKategoriaSzerint,
    } = useContext(IngatlanokContext);

    const [kategoriaId, setKategoriaId] = useState("");

    function handleKategoriaValtas(e) {
        const value = e.target.value;
        setKategoriaId(value);

        if (value === "") {
            getIngatlanok();
        } else {
            getKategoriaSzerint(Number(value));
        }
    }

    if (loading) {
        return <p>Ingatlanok betöltése...</p>;
    }

    return (
        <div className="ingatlanok">
            <label>
                Kategória:&nbsp;
                <select
                    value={kategoriaId}
                    onChange={handleKategoriaValtas}
                >
                    <option value="">Összes</option>

                    {kategoriak.map(k => (
                        <option key={k.id} value={k.id}>
                            {k.nev}
                        </option>
                    ))}
                </select>
            </label>

            <div className="ingatlan-grid">
                {ingatlanokLista.map(ingatlan => (
                    <Ingatlan
                        key={ingatlan.id}
                        ingatlan={ingatlan}
                    />
                ))}
            </div>
        </div>
    );
}
