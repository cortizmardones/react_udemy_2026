import { useEffect, useState } from "react";

interface Props {
    placeholder: string,
    textButton: string,
    onQuery: (query: string) => void
}

export function SearchBar({ placeholder, textButton, onQuery }: Props) {

    const [query, setQuery] = useState<string>('');

    useEffect(() => {
        //console.log('Hola desde el efecto');
    });

    function handleSearch(): void {
        onQuery(query);
        setQuery('');
    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>): void {
        if (event.key === 'Enter') {
            handleSearch();
        }
    }

    return (
        <>
            {/* SEARCH */}
            <div className="search-container">
                <input
                    type="text"
                    placeholder={placeholder}
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <button onClick={handleSearch}>{textButton}</button>
            </div>
        </>);

}