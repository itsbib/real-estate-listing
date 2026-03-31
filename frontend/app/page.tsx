"use client";

import { useState } from "react";
import Link from "next/link";
import { getListings } from "@/lib/api";

interface Listing {
  id: string;
  title: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  suburb: string;
  propertyType: string;
  agent: { name: string };
  internalNotes?: string;
}

export default function Home() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const [filters, setFilters] = useState({
    price_min: "",
    price_max: "",
    beds: "",
    baths: "",
    type: "",
    suburb: "",
    keyword: "",
    page: 1,
    limit: 5,
  });

  const [isAdmin, setIsAdmin] = useState(false);

  const fetchListings = async () => {
    setLoading(true);
    try {
      const query: any = { ...filters };

      if (isAdmin) {
        query.isAdmin = "true";
      }

      const data = await getListings(query);
      setListings(data);
      setHasSearched(true);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value, page: 1 });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchListings();
  };

  const handleAdminToggle = async () => {
    const newValue = !isAdmin;
    setIsAdmin(newValue);

    if (hasSearched) {
      const query: any = { ...filters };
      if (newValue) query.isAdmin = "true";

      setLoading(true);
      const data = await getListings(query);
      setListings(data);
      setLoading(false);
    }
  };

  const handlePageChange = async (delta: number) => {
    const newPage = Math.max(1, filters.page + delta);
    const newFilters = { ...filters, page: newPage };
    setFilters(newFilters);

    const query: any = { ...newFilters };
    if (isAdmin) query.isAdmin = "true";

    setLoading(true);
    const data = await getListings(query);
    setListings(data);
    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Property Search</h1>

      <form
        onSubmit={handleSearch}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6"
      >
        <input
          name="price_min"
          placeholder="Min Price"
          value={filters.price_min}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          name="price_max"
          placeholder="Max Price"
          value={filters.price_max}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          name="beds"
          placeholder="Beds"
          value={filters.beds}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          name="baths"
          placeholder="Baths"
          value={filters.baths}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          name="type"
          placeholder="Type"
          value={filters.type}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          name="suburb"
          placeholder="Suburb"
          value={filters.suburb}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          name="keyword"
          placeholder="Keyword"
          value={filters.keyword}
          onChange={handleChange}
          className="border p-2 rounded col-span-1 sm:col-span-2 lg:col-span-3"
        />

        <div className="mb-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isAdmin}
              onChange={handleAdminToggle}
            />
            View as Admin
          </label>
        </div>

        <button className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 mt-10">
          Search
        </button>
      </form>

      {loading ? (
        <p className="text-center ">Loading...</p>
      ) : listings.length === 0 ? (
        hasSearched && <p className="text-center ">No listings found.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {listings.map((listing) => (
            <Link
              key={listing.id}
              href={`/${listing.id}${isAdmin ? "?isAdmin=true" : ""}`}
              className="border rounded p-4 hover:shadow"
            >
              <h2 className="font-bold text-lg">{listing.title}</h2>
              <p className="">
                {listing.suburb} - {listing.propertyType}
              </p>
              <p>Price: Rs.{listing.price}</p>
              <p>
                Beds: {listing.bedrooms} | Baths: {listing.bathrooms}
              </p>

              {isAdmin && listing.internalNotes && (
                <p className="text-red-500 text-sm mt-2">
                  {listing.internalNotes}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}

      {listings.length > 0 && (
        <div className="flex justify-center mt-6 gap-4 items-center">
          <button
            disabled={filters.page === 1}
            onClick={() => handlePageChange(-1)}
            className="px-4 py-2 border rounded disabled:opacity-50"
          >
            Previous
          </button>
          <span>Page {filters.page}</span>
          <button
            onClick={() => handlePageChange(1)}
            className="px-4 py-2 border rounded"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
