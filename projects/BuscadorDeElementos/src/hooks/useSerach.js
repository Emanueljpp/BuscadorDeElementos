import { useState } from "react"

export const useSearch = (List) => {

    const [search, setSearch] = useState("")

    const filteredList = List.filter(persona =>
        persona.nombre.toLowerCase().includes(search.toLowerCase())
    )

    const isSearching = search.trim() !== "";
    const hasResults = filteredList.length > 0

    return {
        search,
        setSearch,
        filteredList,
        isSearching,
        hasResults
    }
}