export const ListRender = ({ lista }) => { // componente hijo

    return (
        <>
            <ul>
                {
                    lista.map((persona, index) => (
                        <li key={index}>{persona.nombre} - {persona.age}</li>
                    ))
                }
            </ul>
        </>
    )
}