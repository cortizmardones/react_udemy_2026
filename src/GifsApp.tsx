import { useState } from "react";
import { GifList } from "./gifs/components/GifList";
import { PreviousSearched } from "./gifs/components/PreviousSearched";
import { CustomHeader } from "./shared/components/CustomHeader";
import { SearchBar } from './shared/components/SearchBar';
import { getGifsByQuery } from "./gifs/actions/get-gifs-by-query.action";
import type { Gif } from "./gifs/interfaces/gif.interface";

export function GifsApp() {

    const [previousTerms, setPreviousTerms] = useState<string[]>([]);

    const [data, setData] = useState<Gif[]>([]);

    async function handleSearch(query: string): Promise<void> {
        if (query === '') return;
        let queryNormalized = query.toLowerCase().trim();
        if (previousTerms.includes(queryNormalized)) return;
        const nuevosTerminos: string[] = [queryNormalized, ...previousTerms].slice(0, 8);
        setPreviousTerms(nuevosTerminos);

        // LLamada http con axios a servicio externo.
        setData(await getGifsByQuery(queryNormalized));

    }

    function printPreviousTerm(term: string): void {
        console.log(term);
    }

    return (
        <>

            <CustomHeader
                title="Buscador de Gifs"
                description="Descubre y comparte el gif perfecto"
            />

            <SearchBar
                placeholder="Buscar gifs"
                textButton="Buscar"
                onQuery={handleSearch}
            />

            <PreviousSearched
                title="Búsquedas previas"
                data={previousTerms}
                printPreviousTerm={printPreviousTerm}
            />

            {/* <GifList gifs={mockGifs} /> */}
            <GifList gifs={data} />

        </>
    );
}


