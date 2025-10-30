import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchJSON, FALLBACK_EXPERIENCES } from "../../api";

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJSON("/experiences")
      .then(setItems)
      .catch((err) => {
        console.warn("Backend fetch failed — using fallback seed", err);
        setItems(FALLBACK_EXPERIENCES);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-[1100px] mx-auto p-4">
      <div className="bg-white rounded-lg p-4 shadow-card">
        <h2 className="text-xl font-semibold">Explore Experiences</h2>
        <p className="text-sm text-gray-500 mt-2">
          Browse and book unique travel experiences.
        </p>
      </div>

      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {loading ? (
          <div className="bg-white rounded-lg p-4 shadow-card">Loading...</div>
        ) : (
          items.map((it) => (
            <div key={it._id} className="bg-white rounded-lg p-3 shadow-card">
              <div className="w-full h-[180px] overflow-hidden rounded-md">
                <img
                  src={
                    it.images && it.images.length
                      ? it.images[0]
                      : "https://via.placeholder.com/600x320"
                  }
                  alt={it.title}
                  className="w-full h-full object-cover block"
                />
              </div>
              <h3 className="mt-2 font-semibold text-lg">{it.title}</h3>
              <p className="text-sm text-gray-500">
                {it.location || "Various locations"}
              </p>
              <div className="flex justify-between items-center mt-3">
                <div className="font-bold text-[#111827]">
                  ₹{it.price}
                </div>
                <Link
                  to={`/experience/${it._id}`}
                  className="inline-block px-3 py-2 bg-primary text-white rounded-md text-sm font-medium hover:bg-blue-700 transition"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
