import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, LineChart, Line, Tooltip, Legend } from "recharts";

export default function Charts({ products }) {
  const statusData = [
    { name: "Aktif", value: products.filter((p) => p.status === "Aktif").length },
    { name: "Habis", value: products.filter((p) => p.status === "Habis").length },
    { name: "Dihentikan", value: products.filter((p) => p.status === "Dihentikan").length },
  ];
  const colors = ["#4ade80", "#9ca3af", "#f87171"];

  const ratingData = products.map((p) => ({ name: p.nama, rating: Number(p.rating) }));

  const spendingData = [];
  products.forEach((p) => {
    const month = new Date(p.tanggalBeli).toLocaleString("default", { month: "short" });
    const found = spendingData.find((d) => d.month === month);
    if (found) found.total += Number(p.harga);
    else spendingData.push({ month, total: Number(p.harga) });
  });

  return (
    <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="border p-4 rounded bg-white shadow text-center">
        <h3 className="font-semibold mb-2">📊 Status Produk</h3>
        <PieChart width={250} height={250}>
          <Pie data={statusData} dataKey="value" outerRadius={100} label>
            {statusData.map((_, i) => <Cell key={i} fill={colors[i]} />)}
          </Pie>
        </PieChart>
      </div>

      <div className="border p-4 rounded bg-white shadow text-center">
        <h3 className="font-semibold mb-2">⭐ Rating Produk</h3>
        <BarChart width={250} height={250} data={ratingData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="rating" fill="#f472b6" />
        </BarChart>
      </div>

      <div className="border p-4 rounded bg-white shadow text-center">
        <h3 className="font-semibold mb-2">💸 Pengeluaran/Bulan</h3>
        <LineChart width={250} height={250} data={spendingData}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="total" stroke="#3b82f6" />
        </LineChart>
      </div>
    </div>
  );
}
