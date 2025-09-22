
import { useState, useEffect } from "react";
import TextareaAutosize from "react-textarea-autosize";

export default function ProductForm({ onSubmit, editData }) {
  const [form, setForm] = useState({
    nama: "",
    merek: "",
    kategori: "",
    harga: "",
    tanggalBeli: "",
    rating: "",
    catatan: "",
    status: "Aktif",
    foto: "",
  });

  useEffect(() => {
    if (editData) setForm(editData);
  }, [editData]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "foto" && files[0]) {
      setForm({ ...form, foto: files[0] }); // simpan File, bukan URL
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({
      nama: "",
      merek: "",
      kategori: "",
      harga: "",
      tanggalBeli: "",
      rating: "",
      catatan: "",
      status: "Aktif",
      foto: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 border rounded-lg shadow-md bg-white max-w-4xl mx-auto"
    >
      <h2 className="text-2xl font-semibold mb-4">
        {editData ? "✏️ Edit Produk" : "➕ Tambah Produk Baru"}
      </h2>

      <div className="grid grid-cols-2 gap-4">
        <input
          type="text"
          name="nama"
          value={form.nama}
          onChange={handleChange}
          placeholder="Nama Produk"
          className="p-2 border rounded"
          required
        />
        <input
          type="text"
          name="merek"
          value={form.merek}
          onChange={handleChange}
          placeholder="Merek"
          className="p-2 border rounded"
        />
        <input
          type="text"
          name="kategori"
          value={form.kategori}
          onChange={handleChange}
          placeholder="Kategori"
          className="p-2 border rounded"
        />
        <input
          type="number"
          name="harga"
          value={form.harga}
          onChange={handleChange}
          placeholder="Harga"
          className="p-2 border rounded"
        />
        <input
          type="date"
          name="tanggalBeli"
          value={form.tanggalBeli}
          onChange={handleChange}
          className="p-2 border rounded"
        />
        <input
          type="number"
          name="rating"
          value={form.rating}
          onChange={handleChange}
          placeholder="Rating (1-5)"
          className="p-2 border rounded"
        />
        <TextareaAutosize
          minRows={1}
          maxRows={8}
          className="border-2 border-purple-300 rounded-xl p-3 w-full 
                    focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-sm"
          placeholder="Catatan"
        />
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="p-2 border rounded"
        >
          <option>Aktif</option>
          <option>Habis</option>
          <option>Dihentikan</option>
        </select>
        <input
          type="file"
          name="foto"
          onChange={handleChange}
          className="p-2"
        />
        {form.foto && (
          <img
            src={
              form.foto instanceof File
                ? URL.createObjectURL(form.foto)
                : form.foto
            }
            alt="Preview"
            className="w-20 h-28 object-cover rounded"
          />
        )}
      </div>

      <button
        type="submit"
        className="mt-4 px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600 transition"
      >
        {editData ? "💾 Update Produk" : "💾 Simpan Produk"}
      </button>
    </form>
  );
}
