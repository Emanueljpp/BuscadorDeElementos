import { SearchBox } from "./SearchBox"
import { ListRender } from "./List"
import { useSearch } from "../hooks/useSerach"

export const ResultList = () => { //componenpadre

    const List = [
        { nombre: "emanuel", age: 23 },
        { nombre: "estefany", age: 25 },
        { nombre: "mama", age: 54 },
        { nombre: "papa", age: 53 },
        { nombre: "valeria", age: 18 },
        { nombre: "hector", age: 22 },
        { nombre: "mirta", age: 87 },
        { nombre: "manuel", age: 29 },
        { nombre: "maria", age: 26 }
    ]

    const { search, setSearch, filteredList, isSearching, hasResults } = useSearch(List)

    return (
        <>
            <h1> SearchBox:</h1>
            <hr />
            <SearchBox
                value={search}
                onChange={setSearch}
            />
            {
                isSearching && hasResults && (
                    < ListRender lista={filteredList} />
                )
            }

            {
                isSearching && !hasResults && (
                    <p>No hay Resultados...</p>
                )
            }
        </>
    )
}