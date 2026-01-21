export const SearchBox = ({ value, onChange }) => { // Componente Hijo

    const handleOnInputChange = (event) => {
        onChange(event.target.value)
    }

    return (
        <>
            <div className="input-group">
                <span className="input-group-text" id="visible-addon">🔍</span>
                <input
                    type="text"
                    className="form-control"
                    placeholder="Search..."
                    aria-label="Username"
                    aria-describedby="visible-addon"
                    value={value}
                    onChange={handleOnInputChange}
                />
                <input type="text" className="form-control d-none" placeholder="Hidden input" aria-label="Hidden input" aria-describedby="visible-addon" />
            </div>
        </>
    )
}