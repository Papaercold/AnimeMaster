import { useEffect, useState } from "react";
import { API_BASE } from "../utils";
import { MediaCard } from "../components/MediaCard";
import { BaseItem } from "../types";

export const RecommendView = () => {
  const [items, setItems] = useState<BaseItem[]>([]);
  const [preferredType, setPreferredType] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch recommended data
  useEffect(() => {
    const loadRecommend = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(`${API_BASE}/api/recommend`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const json = await res.json();

        if (json.status !== "success") {
          setError(json.message || "Failed to load recommendations");
          setLoading(false);
          return;
        }

        setPreferredType(json.preferred_type || "");
        setItems(json.data || []);
        setLoading(false);
      } catch (err) {
        setError("Network error");
        setLoading(false);
      }
    };

    loadRecommend();
  }, []);

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-3xl font-bold mb-4">
        Recommended for You {preferredType ? `(${preferredType})` : ""}
      </h1>

      {/* Error state */}
      {error && (
        <p className="text-red-400 font-semibold text-lg">{error}</p>
      )}

      {/* Loading skeleton */}
      {loading && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="w-full h-64 bg-slate-700/40 rounded-xl animate-pulse"
            />
          ))}
        </div>
      )}

      {/* Empty */}
      {!loading && items.length === 0 && (
        <p className="text-slate-400 text-lg mt-4">
          Add some items to your library to get personalized recommendations!
        </p>
      )}

      {/* Show media cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map((item) => (
          <MediaCard
            key={String(item.mal_id)}
            item={item}
            onClick={() => console.log("TODO: open details")}
          />
        ))}
      </div>
    </div>
  );
};
