"use client";

import { useState } from "react";
import SearchSkeleton from "@/app/components/SearchSkeleton";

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

        try {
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
        <div className="min-h-screen bg-gray-50 py-10 px-6">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-8 text-center text-gray-900">
                    Product Search (CSR)
                </h1>

                <input
                    type="text"
                    placeholder="Search product..."
                    value={query}
                    onChange={(e) => handleSearch(e.target.value)}
                    className="w-full p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 mb-6"
                />

                <div className="mt-8 grid md:grid-cols-2 gap-6">
                    {loading &&
                        Array.from({ length: 4 }).map((_, i) => (
                            <SearchSkeleton key={i} />
                        ))}
                    {error && <p className="text-red-500">{error}</p>}

                    {results.map((product) => (
                        <div
                            key={product.id}
                            className="bg-white rounded-xl shadow-md p-5"
                        >
                            <h2 className="font-semibold mb-2">
                                {product.title}
                            </h2>
                            <p className="text-sm text-gray-600 line-clamp-2">
                                {product.description}
                            </p>
                            <p className="mt-3 font-bold text-blue-600">
                                ${product.price}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}