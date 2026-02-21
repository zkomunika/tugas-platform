"use client";

import {useState} from "react";

export default function SearchPage() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSearch = async (value) => {
        setQuery(value);

        if (value.length < 2) {
            setResults([]);
            setError(null);
            return;
        }

        try{
            setLoading(true);
            setError(null);

            const res = await fetch(
                `https://dummyjson.com/products/search?q=${value}`,
            );

            if (!res.ok) {
                throw new Error("Failed to fetch products");
            }

            const data = await res.json();
            setResults(data.products);

        } catch (error) {
            console.error(error);
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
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
                {loading && <p>Loading...</p>}
                {error && <p style={{color: "red"}}>{error}</p>}

                {results.map((product) => (
                    <div key={product.id}>
                        {product.title}
                    </div>
                ))}
            </div>
        </div>
    )
}