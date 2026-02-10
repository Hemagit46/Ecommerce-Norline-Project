import { useState, useEffect } from "react";
import { Pencil, Trash2, Plus, Upload, Eye } from "lucide-react";

import {
  getProductsApi,
  createProductApi,
  updateProductApi,
  deleteProductApi,
} from "../services/api";

// ---------- REUSABLE POPUP ----------
function Popup({ show, message, onConfirm, onClose, confirmOnly }) {
  if (!show) return null;
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl px-8 py-6 text-center w-80">
        <p className="text-gray-800 font-medium mb-5">{message}</p>
        <div className="flex gap-3 justify-center">
          {confirmOnly ? (
            <>
              <button
                onClick={onConfirm}
                className="flex-1 bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
              >
                Yes
              </button>
              <button
                onClick={onClose}
                className="flex-1 bg-gray-300 py-2 rounded-lg hover:bg-gray-400 transition"
              >
                No
              </button>
            </>
          ) : (
            <button
              onClick={onClose}
              className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
            >
              OK
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  const [products, setProducts] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const [showViewModal, setShowViewModal] = useState(false);
  const [viewProduct, setViewProduct] = useState(null);

  const [currentProduct, setCurrentProduct] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    stock: "",
    image: "",
  });

  const [popup, setPopup] = useState({
    show: false,
    message: "",
    onConfirm: null,
    confirmOnly: false,
  });

  // ✅ Load products from DB
  const refreshProducts = async () => {
    const list = await getProductsApi();
    setProducts(Array.isArray(list) ? list : []);
  };

  useEffect(() => {
    (async () => {
      try {
        await refreshProducts();
      } catch (e) {
        setPopup({
          show: true,
          message: e?.message || "Failed to load products",
        });
      }
    })();
  }, []);

  // =============================
  // Image upload (base64)
  // =============================
  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  // =============================
  // ✅ Add product -> DB
  // =============================
  const handleAdd = async () => {
    if (!formData.name || !formData.price || !formData.stock) {
      return setPopup({ show: true, message: "Please fill all fields" });
    }

    try {
      await createProductApi({
        name: formData.name,
        price: Number(formData.price),
        stock: Number(formData.stock),
        image: formData.image, // base64 allowed if backend column is LONGTEXT
      });

      setFormData({ name: "", price: "", stock: "", image: "" });
      await refreshProducts();

      setPopup({ show: true, message: "Product added successfully!" });
    } catch (e) {
      setPopup({ show: true, message: e?.message || "Failed to add product" });
    }
  };

  // =============================
  // Edit
  // =============================
  const handleEdit = (product) => {
    setEditMode(true);
    setCurrentProduct(product);

    setFormData({
      name: product.name ?? "",
      price: product.price ?? "",
      stock: product.stock ?? "",
      image: product.image ?? "",
    });

    setShowModal(true);
  };

  // ✅ Save edit -> DB
  const handleSaveEdit = async () => {
    if (!currentProduct?.id) return;

    try {
      await updateProductApi(currentProduct.id, {
        name: formData.name,
        price: Number(formData.price),
        stock: Number(formData.stock),
        image: formData.image,
      });

      setShowModal(false);
      setEditMode(false);
      setCurrentProduct(null);

      await refreshProducts();
      setPopup({ show: true, message: "Product updated successfully!" });
    } catch (e) {
      setPopup({
        show: true,
        message: e?.message || "Failed to update product",
      });
    }
  };

  // ✅ Delete -> DB
  const handleDelete = (id) => {
    setPopup({
      show: true,
      message: "Delete this product?",
      confirmOnly: true,
      onConfirm: async () => {
        try {
          await deleteProductApi(id);
          await refreshProducts();
          setPopup({ show: true, message: "Product deleted successfully!" });
        } catch (e) {
          setPopup({
            show: true,
            message: e?.message || "Failed to delete product",
          });
        }
      },
      onClose: () =>
        setPopup({ show: false, message: "", onConfirm: null, confirmOnly: false }),
    });
  };

  // View
  const handleView = (product) => {
    setViewProduct(product);
    setShowViewModal(true);
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Products</h1>

      {/* ================= Add Product ================= */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
        <input
          type="text"
          placeholder="Product name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="px-4 py-3 bg-black text-white border rounded-lg"
        />

        <input
          type="number"
          placeholder="Price"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          className="px-4 py-3 bg-black text-white border rounded-lg"
        />

        <input
          type="number"
          placeholder="Stock"
          value={formData.stock}
          onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
          className="px-4 py-3 bg-black text-white border rounded-lg"
        />

        {/* Upload */}
        <div>
          <input
            type="file"
            id="upload"
            className="hidden"
            accept="image/*"
            onChange={handleImageUpload}
          />
          <label
            htmlFor="upload"
            className="flex items-center justify-center gap-2 px-4 py-3 bg-black border rounded-lg cursor-pointer"
          >
            <Upload size={18} />
            {formData.image ? "Image Added" : "Upload"}
          </label>
        </div>

        <button
          onClick={handleAdd}
          className="bg-black text-white border rounded-lg flex items-center justify-center gap-2"
        >
          <Plus size={18} />
          Add
        </button>
      </div>

      {/* ================= Table ================= */}
      <div className="bg-black rounded-xl overflow-x-auto shadow-lg">
        <table className="w-full table-fixed text-sm text-white">
          <thead className="bg-gray-900 text-gray-400 uppercase text-xs tracking-wider">
            <tr>
              <th className="p-4 w-24">Image</th>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Price</th>
              <th className="p-4 text-left">Stock</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-center w-40">Action</th>
            </tr>
          </thead>

          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-8 text-center text-gray-500">
                  No products found
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr
                  key={product.id}
                  className="border-t border-gray-800 hover:bg-gray-900 transition"
                >
                  <td className="p-4 flex justify-center">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt=""
                        className="w-14 h-14 object-cover rounded-lg"
                      />
                    ) : (
                      "No Image"
                    )}
                  </td>

                  <td className="p-4">{product.name}</td>
                  <td className="p-4">₹ {product.price}</td>
                  <td className="p-4">{product.stock}</td>
                  <td className="p-4 text-green-400 font-semibold">
                    {product.status || "Active"}
                  </td>

                  <td className="p-4">
                    <div className="flex justify-center gap-3">
                      <button
                        onClick={() => handleView(product)}
                        className="p-2 bg-blue-600 rounded-lg"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        onClick={() => handleEdit(product)}
                        className="p-2 bg-white text-black rounded-lg"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => handleDelete(product.id)}
                        className="p-2 bg-red-600 rounded-lg"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ================= Edit Modal ================= */}
      {showModal && editMode && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
          <div className="bg-white text-black p-6 rounded-xl w-96 space-y-4">
            <h2 className="text-xl font-bold">Edit Product</h2>

            <input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full border p-2"
            />

            <input
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              className="w-full border p-2"
            />

            <input
              value={formData.stock}
              onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
              className="w-full border p-2"
            />

            <div className="space-y-2">
              <div className="w-full h-32 border rounded-lg flex items-center justify-center overflow-hidden bg-gray-100">
                {formData.image ? (
                  <img src={formData.image} alt="" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-gray-400 text-sm">No Image</span>
                )}
              </div>

              <input
                type="file"
                id="editUpload"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />

              <label
                htmlFor="editUpload"
                className="block text-center bg-black text-white py-2 rounded cursor-pointer"
              >
                Change Image
              </label>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 bg-gray-300 p-2 rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleSaveEdit}
                className="flex-1 bg-black text-white p-2 rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= View Modal ================= */}
      {showViewModal && viewProduct && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
          <div className="bg-white text-black p-6 rounded-xl w-96">
            <h2 className="text-xl font-bold mb-4">Product Details</h2>

            {viewProduct.image && (
              <img
                src={viewProduct.image}
                alt=""
                className="w-full h-40 object-cover rounded mb-4"
              />
            )}

            <p><b>Name:</b> {viewProduct.name}</p>
            <p><b>Price:</b> ₹ {viewProduct.price}</p>
            <p><b>Stock:</b> {viewProduct.stock}</p>
            <p><b>Status:</b> {viewProduct.status || "Active"}</p>

            <button
              onClick={() => setShowViewModal(false)}
              className="mt-5 w-full bg-black text-white p-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* ================= CENTER POPUP ALERT ================= */}
      <Popup
        show={popup.show}
        message={popup.message}
        onConfirm={popup.onConfirm}
        onClose={() =>
          setPopup({ show: false, message: "", onConfirm: null, confirmOnly: false })
        }
        confirmOnly={popup.confirmOnly}
      />
    </div>
  );
}
