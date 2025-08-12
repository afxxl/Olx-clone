import { useState, useRef, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, useParams } from "react-router-dom";
import { doc, updateDoc, getDoc } from "firebase/firestore";
import { db } from "../utils/firebase";
import { uploadToCloudinary } from "../utils/uploadToCloudinary";
import Header from "./Header";

const EditAd = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [imageUploading, setImageUploading] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [productData, setProductData] = useState(null);

  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();

  const titleRef = useRef();
  const descriptionRef = useRef();
  const priceRef = useRef();
  const categoryRef = useRef();
  const locationRef = useRef();
  const phoneRef = useRef();
  const imageRef = useRef();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/");
      return;
    }

    const fetchProduct = async () => {
      try {
        const docRef = doc(db, "products", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = { id: docSnap.id, ...docSnap.data() };

          if (data.sellerId !== user.uid) {
            alert("You can only edit your own ads!");
            navigate("/my-ads");
            return;
          }

          setProductData(data);
          if (data.images && data.images.length > 0) {
            setImagePreview(data.images[0]);
          }
        } else {
          alert("Product not found!");
          navigate("/my-ads");
        }
      } catch (error) {
        console.error("Error fetching product:", error);
        setError("Failed to load product data");
      }
    };

    fetchProduct();
  }, [id, user, isAuthenticated, navigate]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);

      const reader = new FileReader();
      reader.onload = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const uploadImage = async () => {
    if (!selectedImage) return null;

    setImageUploading(true);
    const result = await uploadToCloudinary(selectedImage);
    setImageUploading(false);

    if (result.success) {
      return result.url;
    } else {
      setError("Failed to upload image: " + result.error);
      return null;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const title = titleRef.current.value.trim();
      const description = descriptionRef.current.value.trim();
      const price = parseInt(priceRef.current.value);
      const category = categoryRef.current.value;
      const location = locationRef.current.value.trim();
      const phone = phoneRef.current.value.trim();

      if (
        !title ||
        !description ||
        !price ||
        !category ||
        !location ||
        !phone
      ) {
        setError("Please fill in all fields");
        return;
      }

      let imageUrl =
        productData.images && productData.images.length > 0
          ? productData.images[0]
          : null;

      if (selectedImage) {
        const newImageUrl = await uploadImage();
        if (newImageUrl) {
          imageUrl = newImageUrl;
        }
      }

      const updatedData = {
        title,
        description,
        price,
        category,
        location,
        phone,
        images: imageUrl ? [imageUrl] : [],
        updatedAt: new Date(),
      };

      await updateDoc(doc(db, "products", id), updatedData);

      alert("Ad updated successfully!");
      navigate("/my-ads");
    } catch (error) {
      console.error("Error updating ad:", error);
      setError(`Failed to update ad: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    setSelectedImage(null);

    if (imageRef.current) {
      imageRef.current.value = "";
    }
  };

  const triggerImageUpload = () => {
    if (imageRef.current) {
      imageRef.current.click();
    }
  };

  if (!productData) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">
              Edit Your Ad
            </h1>

            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Product Images
                </label>

                <input
                  ref={imageRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />

                {!imagePreview ? (
                  <div
                    onClick={triggerImageUpload}
                    className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors cursor-pointer"
                  >
                    <div className="space-y-2">
                      <svg
                        className="w-12 h-12 text-gray-400 mx-auto"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                        />
                      </svg>
                      <p className="text-gray-600">Click to upload an image</p>
                    </div>
                  </div>
                ) : (
                  <div className="relative">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={removeImage}
                      className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-1 hover:bg-red-700"
                    >
                      ✕
                    </button>
                    <button
                      type="button"
                      onClick={triggerImageUpload}
                      className="absolute bottom-2 right-2 bg-blue-600 text-white rounded-full p-2 hover:bg-blue-700"
                    >
                      📷
                    </button>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category *
                </label>
                <select
                  ref={categoryRef}
                  required
                  defaultValue={productData.category}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-600"
                >
                  <option value="">Select Category</option>
                  <option value="cars">Cars</option>
                  <option value="mobiles">Mobile Phones</option>
                  <option value="electronics">Electronics</option>
                  <option value="furniture">Furniture</option>
                  <option value="fashion">Fashion</option>
                  <option value="books">Books</option>
                  <option value="sports">Sports</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ad Title *
                </label>
                <input
                  ref={titleRef}
                  type="text"
                  defaultValue={productData.title}
                  required
                  maxLength="100"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description *
                </label>
                <textarea
                  ref={descriptionRef}
                  defaultValue={productData.description}
                  required
                  rows="4"
                  maxLength="1000"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Price (₹) *
                </label>
                <input
                  ref={priceRef}
                  type="number"
                  defaultValue={productData.price}
                  required
                  min="1"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Location *
                </label>
                <input
                  ref={locationRef}
                  type="text"
                  defaultValue={productData.location}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Contact Number *
                </label>
                <input
                  ref={phoneRef}
                  type="tel"
                  defaultValue={productData.phone}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => navigate("/my-ads")}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 rounded-md transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading || imageUploading}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 rounded-md transition-colors flex items-center justify-center"
                >
                  {loading || imageUploading ? (
                    <>
                      <svg
                        className="animate-spin w-5 h-5 mr-2"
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
                      {imageUploading ? "Uploading..." : "Updating..."}
                    </>
                  ) : (
                    "Update Ad"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditAd;
