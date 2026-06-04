
interface Props {
    title: string,
    data: string[],
    //ESTO ES NUEVO, ACÁ LE PASO UNA FUNCION COMO PROPS
    printPreviousTerm: (term: string) => void
}


export function PreviousSearched({ title, data, printPreviousTerm }: Props) {
    return (
        <>
            {/* BÚSQUEDAS PREVIAS */}
            <div className="previous-searches">
                <h2>{title}</h2>
                <ul className="previous-searches-list">
                    {data.map((item: string, index: number) => (
                        <li key={index} onClick={() => printPreviousTerm(item)}> {item} </li>
                    ))}
                </ul>
            </div>

        </>);
}