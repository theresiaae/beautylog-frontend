import { useState, useEffect } from "react";
import axios from "axios";
import ProductForm from "../components/ProductForm";
import ProductList from "../components/ProductList";
import Charts from "../components/Charts";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [editProduct, setEditProduct] = useState(null);
  const [filterCategory, setFilterCategory] = useState("Semua");
  const [filterMonth, setFilterMonth] = useState("Semua");

  // ✅ Ambil data produk dari backend saat pertama kali render
  useEffect(() => {
    axios
      .get("http://localhost:8080/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  // ✅ Tambah / Update produk
  const handleAddProduct = async (product) => {
    try {
      const formData = new FormData();
      Object.entries(product).forEach(([key, value]) => {
        formData.append(key, value);
      });

      if (editProduct) {
        // Update produk
        const res = await axios.put(
          `http://localhost:8080/products/${editProduct.id}`,
          formData,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
        setProducts((prev) =>
          prev.map((p) => (p.id === editProduct.id ? res.data : p))
        );
        setEditProduct(null);
      } else {
        // Tambah produk baru
        const res = await axios.post("http://localhost:8080/products", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setProducts((prev) => [res.data, ...prev]); // 🔥 langsung taruh di atas
      }
    } catch (err) {
      console.error("Save error:", err);
    }
  };

  // ✅ Hapus produk
  const handleDelete = async (id) => {
    if (window.confirm("Yakin ingin menghapus produk ini?")) {
      try {
        await axios.delete(`http://localhost:8080/products/${id}`);
        setProducts((prev) => prev.filter((p) => p.id !== id));
      } catch (err) {
        console.error("Delete error:", err);
      }
    }
  };

  // ✅ Filter produk
  const filteredProducts = products.filter((p) => {
    const date = p.tanggalBeli ? new Date(p.tanggalBeli) : null;
    const month =
      date && !isNaN(date)
        ? date.toLocaleString("default", { month: "long" })
        : "";

    const byCategory =
      filterCategory === "Semua" ||
      (p.kategori &&
        p.kategori.toLowerCase() === filterCategory.toLowerCase());

    const byMonth =
      filterMonth === "Semua" ||
      month.toLowerCase() === filterMonth.toLowerCase();

    return byCategory && byMonth;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
      {/* Header */}
      <div className="bg-white border-b-4 border-pink-300 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent mb-4">
              💖 BeautyLog
            </h1>
            <p className="text-gray-600 text-xl font-medium">
              Track produk kecantikanmu dengan gaya & insight yang menawan!
            </p>
            <div className="flex justify-center mt-4">
              <div className="flex gap-2">
                <div className="w-3 h-3 bg-pink-400 rounded-full"></div>
                <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
                <div className="w-3 h-3 bg-indigo-400 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Form */}
        <ProductForm onSubmit={handleAddProduct} editData={editProduct} />

        {/* Filter */}
        <div className="bg-white border-2 border-purple-200 rounded-2xl shadow-lg p-6 mb-8">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-pink-600 bg-clip-text text-transparent mb-2">
              🔍 Filter & Cari Produk
            </h3>
            <div className="w-16 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mx-auto rounded-full"></div>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            <div className="min-w-[200px]">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Kategori
              </label>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full p-3 border-2 border-purple-200 rounded-xl focus:border-purple-400 focus:outline-none transition-all duration-300"
              >
                <option>Semua</option>
                <option>Serum</option>
                <option>Cleanser</option>
                <option>Moisturizer</option>
                <option>Lipstick</option>
                <option>Sunscreen</option>
              </select>
            </div>

            <div className="min-w-[200px]">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Bulan Pembelian
              </label>
              <select
                value={filterMonth}
                onChange={(e) => setFilterMonth(e.target.value)}
                className="w-full p-3 border-2 border-purple-200 rounded-xl focus:border-purple-400 focus:outline-none transition-all duration-300"
              >
                <option>Semua</option>
                <option>January</option>
                <option>February</option>
                <option>March</option>
                <option>April</option>
                <option>May</option>
                <option>June</option>
                <option>July</option>
                <option>August</option>
                <option>September</option>
                <option>October</option>
                <option>November</option>
                <option>December</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product List */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent mb-2">
              📋 Koleksi Produkmu ({filteredProducts.length})
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-indigo-400 to-purple-500 mx-auto rounded-full"></div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-8xl mb-4">🌸</div>
              <p className="text-gray-500 text-xl font-medium">
                Belum ada produk. Yuk tambahkan produk pertamamu! 💕
              </p>
            </div>
          ) : (
            <ProductList
              products={filteredProducts}
              onEdit={setEditProduct}
              onDelete={handleDelete}
            />
          )}
        </div>

        {/* Charts */}
        {filteredProducts.length > 0 && (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-500 to-blue-600 bg-clip-text text-transparent mb-2">
                📊 Statistik & Visualisasi Data
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-blue-500 mx-auto rounded-full"></div>
            </div>
            <Charts products={filteredProducts} />
          </div>
        )}
      </div>
    </div>
  );
}
