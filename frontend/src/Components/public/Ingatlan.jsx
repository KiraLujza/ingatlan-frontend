import { createContext, useEffect, useState } from "react";

export const IngatlanokContext = createContext();

export default function IngatlanokProvider({ children }) {
    const [ingatlanokLista, setIngatlanokLista] = useState([]);
    const [kategoriak, setKategoriak] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            fetch("/api/ingatlanok").then(r => r.json()),
            fetch("/api/kategoriak").then(r => r.json())
        ])
            .then(([ingatlanok, kategoriak]) => {
                setIngatlanokLista(ingatlanok);
                setKategoriak(kategoriak);
            })
            .finally(() => setLoading(false));
    }, []);

    function getKategoriaNev(kategoriaId) {
        return kategoriak.find(k => k.id === kategoriaId)?.nev || "Egyéb";
    }

    function getKategoriaSzerint(kategoriaId) {
        setIngatlanokLista(prev =>
            prev.filter(i => i.kategoriak_id === kategoriaId)
        );
    }

    return (
        <IngatlanokContext.Provider
            value={{
                ingatlanokLista,
                kategoriak,
                loading,
                getKategoriaNev,
                getKategoriaSzerint
            }}
        >
            {children}
        </IngatlanokContext.Provider>
    );
}
