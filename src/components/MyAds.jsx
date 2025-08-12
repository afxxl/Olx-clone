import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { doc, deleteDoc, updateDoc } from "firebase/firestore";
import { db } from "../utils/firebase";
import Header from "./Header";
import { useUserProducts } from "../hooks/useProducts";

const MyAds = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { products, loading, error, refetch } = useUserProducts(user?.uid);
  const [deleteLoading, setDeleteLoading] = useState(null);

  if (!isAuthenticated) {
    navigate("/");
    return null;
  }

  const handleDelete = async (productId) => {
    if (!confirm("Are you sure you want to delete this ad?")) return;

    setDeleteLoading(productId);
    try {
      await deleteDoc(doc(db, "products", productId));
      await refetch();
      alert("Ad deleted successfully!");
    } catch (error) {
      console.error("Error deleting ad:", error);
      alert("Failed to delete ad. Please try again.");
    } finally {
      setDeleteLoading(null);
    }
  };

  const handleStatusToggle = async (productId, currentStatus) => {
    const newStatus = currentStatus === "active" ? "sold" : "active";

    try {
      await updateDoc(doc(db, "products", productId), {
        status: newStatus,
      });
      await refetch();
      alert(`Ad marked as ${newStatus}!`);
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Failed to update status. Please try again.");
    }
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading your ads...</p>
          </div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <p className="text-red-600 text-lg">{error}</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800">My Ads</h1>
            <button
              onClick={() => navigate("/post-ad")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold"
            >
              + Post New Ad
            </button>
          </div>

          {products.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-gray-500 text-4xl">📝</span>
              </div>
              <p className="text-gray-600 text-lg mb-2">No ads posted yet</p>
              <p className="text-gray-500 mb-4">
                Start selling by posting your first ad!
              </p>
              <button
                onClick={() => navigate("/post-ad")}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
              >
                Post Your First Ad
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden"
                >
                  <div className="h-48 bg-gray-200 flex items-center justify-center relative">
                    {product.images && product.images.length > 0 ? (
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-gray-500 text-4xl">📷</span>
                    )}

                    {/* Status Badge */}
                    <div className="absolute top-2 right-2">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          product.status === "active"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {product.status === "active" ? "Active" : "Sold"}
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">
                      {product.title}
                    </h3>

                    <p className="text-xl font-bold text-gray-900 mb-2">
                      ₹ {product.price?.toLocaleString()}
                    </p>

                    <p className="text-sm text-gray-600 mb-1">
                      {product.location}
                    </p>

                    <p className="text-xs text-gray-500 mb-4">
                      Posted{" "}
                      {product.createdAt?.toDate?.()?.toLocaleDateString() ||
                        "Recently"}
                    </p>

                    <div className="flex gap-2">
                      <button
                        onClick={() => navigate(`/product/${product.id}`)}
                        className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-3 rounded text-sm font-medium"
                      >
                        View
                      </button>

                      <button
                        onClick={() => navigate(`/edit-ad/${product.id}`)}
                        className="flex-1 bg-blue-100 hover:bg-blue-200 text-blue-800 py-2 px-3 rounded text-sm font-medium"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          handleStatusToggle(product.id, product.status)
                        }
                        className={`flex-1 py-2 px-3 rounded text-sm font-medium ${
                          product.status === "active"
                            ? "bg-orange-100 hover:bg-orange-200 text-orange-800"
                            : "bg-green-100 hover:bg-green-200 text-green-800"
                        }`}
                      >
                        {product.status === "active"
                          ? "Mark Sold"
                          : "Mark Active"}
                      </button>

                      <button
                        onClick={() => handleDelete(product.id)}
                        disabled={deleteLoading === product.id}
                        className="flex-1 bg-red-100 hover:bg-red-200 text-red-800 py-2 px-3 rounded text-sm font-medium disabled:opacity-50 flex items-center justify-center"
                      >
                        {deleteLoading === product.id ? (
                          <svg
                            className="animate-spin w-4 h-4"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                        ) : (
                          "Delete"
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MyAds;
