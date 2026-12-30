
import { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [hasNext, setHasNext] = useState(true);

  const LIMIT = 30;

  // Fetch data whenever page changes
  useEffect(() => {
    const getData = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `https://picsum.photos/v2/list?page=${page}&limit=${LIMIT}`
        );

        setUserData(response.data);
        setHasNext(response.data.length === LIMIT);

      } catch (err) {
        setError("Failed to fetch images. Please try again.");
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, [page]);

  // Delete image
  const deleteImage = (id) => {
    setUserData((prevData) =>
      prevData.filter((elem) => elem.id !== id)
    );
  };

  // Previous page
  const prevPage = () => {
    setPage((prev) => Math.max(prev - 1, 1));
  };

  // Next page
  const nextPage = () => {
    if (hasNext) {
      setPage((prev) => prev + 1);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-6 sm:p-10">

      {/* Header */}
      <div className="max-w-7xl mx-auto mb-10">
        <h1 className="text-4xl font-bold">
          Image Gallery<span className="text-blue-500">.</span>
        </h1>

        <p className="text-gray-400 mt-2">
          Explore beautiful images from around the world.
        </p>

        <p className="mt-5 text-gray-400">
          Total Images: {userData.length}
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <h2 className="text-center text-blue-400 text-xl py-10">
          Loading images...
        </h2>
      )}

      {/* Error */}
      {!loading && error && (
        <p className="text-center text-red-400 py-10">
          {error}
        </p>
      )}

      {/* Empty State */}
      {!loading && !error && userData.length === 0 && (
        <p className="text-center text-gray-400 py-10">
          No images available.
        </p>
      )}

      {/* Image Gallery */}
      {!loading && !error && userData.length > 0 && (
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">

          {userData.map((elem) => (
            <div
              key={elem.id}
              className="group bg-[#1e293b] rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 transition duration-300"
            >
              <a
                href={elem.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={elem.download_url}
                    alt={`Photo by ${elem.author}`}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>
              </a>

              <div className="p-4 flex justify-between items-center gap-3">
                <div className="min-w-0">
                  <h2 className="font-semibold text-lg truncate">
                    {elem.author}
                  </h2>

                  <p className="text-xs text-gray-400 mt-1">
                    Photo ID: {elem.id}
                  </p>
                </div>

                <button
                  onClick={() => deleteImage(elem.id)}
                  className="text-red-400 hover:text-red-300 text-xl"
                  aria-label={`Remove image by ${elem.author}`}
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination Buttons */}
      <div className="flex justify-center items-center gap-6 mt-12 pb-8">

        <button
          onClick={prevPage}
          disabled={page === 1 || loading}
          className="bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed px-6 py-3 rounded-xl font-semibold transition"
        >
          ← Previous
        </button>

        <span className="text-lg font-semibold">
          Page {page}
        </span>

        <button
          onClick={nextPage}
          disabled={!hasNext || loading}
          className="bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed px-6 py-3 rounded-xl font-semibold transition"
        >
          Next →
        </button>

      </div>

    </div>
  );
};

export default App;
