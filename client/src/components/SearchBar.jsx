import { useState } from "react";

function SearchBar({ onSearch, onReset }) {

    const [query, setQuery] = useState("");

    const handleSearch = () => {

        if(query.trim() !== "") {
            onSearch(query);
        }

    };

    const handleReset = () => {

        setQuery("");

        onReset();

    };

    return (

        <div className="d-flex mb-4">

            <input
                type="text"
                className="form-control me-2"
                placeholder="Search news..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />

            <button
                className="btn btn-primary me-2"
                onClick={handleSearch}
            >
                Search
            </button>

            <button
                className="btn btn-secondary"
                onClick={handleReset}
            >
                Home News
            </button>

        </div>

    );

}

export default SearchBar;