"use client";

import {useState} from "react";

export default function SearchPage() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);

    const handleSearch = async (value) => {
        setQuery(value);

        if (value.length < 2) {
            setResults([]);
            return;
        }

        const res = await fetch(
            `https://dummyjson.com/products/search?q=${value}`,
        );

        const data = await res.json();
        setResults(data.products);
    };

    return (
        <div style={{padding: "20px"}}>
            <h1>Product Search (CSR)</h1>
            <input
            type="text"
            placeholder="Search product..."
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            style={{padding: "8px", width: "300px"}}
            />

            <div style={{marginTop: "20px"}}>
                {results.map((product) => (
                    <div key={product.id}>
                        {product.title}
                    </div>
                ))}
            </div>
        </div>
    )
}