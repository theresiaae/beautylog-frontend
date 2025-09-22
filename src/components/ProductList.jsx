// src/components/ProductList.jsx
export default function ProductList({ products, onEdit, onDelete }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((p) => (
        <div
          key={p.id}
          className="product-card bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
        >
          <h3 className="font-bold text-lg text-gray-800 mb-1 line-clamp-1">{p.nama}</h3>
          <p className="text-sm text-gray-600 mb-1">{p.merek}</p>
          <p className="text-xs text-purple-600 font-medium mb-2">{p.kategori}</p>
          <p className="text-lg font-semibold text-pink-600 mb-2">Rp{Number(p.harga).toLocaleString()}</p>
          <div className="flex items-center mb-2">
            <span className="text-yellow-500 mr-1">⭐</span>
            <span className="text-sm">{p.rating}/5</span>
          </div>
          <p className="text-xs mb-3">
            <span className={`px-2 py-1 rounded-full text-white text-xs ${
              p.status === "Aktif" ? "bg-green-500" :
              p.status === "Habis" ? "bg-gray-500" :
              "bg-red-500"
            }`}>
              {p.status}
            </span>
          </p>

{p.foto && (
  <div className="mb-3">
    <img
      src={p.foto instanceof File ? URL.createObjectURL(p.foto) : p.foto}
      alt={p.nama}
      className="image-preview mx-auto w-24 h-32 object-cover rounded-lg"
    />
  </div>
)}


          <div className="flex gap-2">
            <button
              onClick={() => onEdit(p)}
              className="flex-1 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded-lg transition"
            >
              ✏️ Edit
            </button>
            <button
              onClick={() => onDelete(p.id)}
              className="flex-1 py-2 bg-red-500 hover:bg-red-600 text-white text-sm rounded-lg transition"
            >
              🗑️ Hapus
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}