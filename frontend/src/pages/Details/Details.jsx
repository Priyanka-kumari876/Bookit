import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchJSON, FALLBACK_EXPERIENCES } from "../../api";

export default function Details() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadExperience() {
      try {
        const data = await fetchJSON(`/experiences/${id}`);
        setItem(data);
      } catch {
        const fallback = FALLBACK_EXPERIENCES.find((exp) => exp._id === id);
        setItem(fallback || null);
      } finally {
        setLoading(false);
      }
    }
    loadExperience();
  }, [id]);

  if (loading) return <div className="p-4 text-gray-600">Loading...</div>;
  if (!item)
    return (
      <div className="p-4 text-red-500 text-center font-medium">
        Experience not found.
      </div>
    );

  return (
    <div className="max-w-[1100px] mx-auto p-4">
      <div className="bg-white rounded-2xl shadow-card p-6">
        <div className="w-full h-[350px] overflow-hidden rounded-xl mb-4">
          <img
            src={
              item.images && item.images.length
                ? item.images[0]
                : "https://via.placeholder.com/800x400"
            }
            alt={item.title}
            className="w-full h-full object-cover"
          />
        </div>

        <h2 className="text-3xl font-bold text-dark mb-2">{item.title}</h2>
        <p className="text-gray-500 mb-4">{item.location}</p>
        <p className="text-gray-700 mb-6 leading-relaxed">{item.description}</p>

        <div className="flex justify-between items-center border-t pt-4">
          <div className="text-2xl font-semibold text-dark">
            ₹{item.price?.toLocaleString()}
          </div>
          <Link
            to={`/checkout/${item._id}`}
            className="px-5 py-2 bg-primary text-white rounded-lg font-medium hover:bg-blue-700 transition"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}
