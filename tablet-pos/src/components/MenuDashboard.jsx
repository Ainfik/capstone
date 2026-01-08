import { useState } from "react";
import SalesChart from "./SalesChart";
import { salesData } from "../data/salesDummy";

export default function MenuDashboard() {
  const [mode, setMode] = useState("daily");

  const data = salesData[mode];

  const totalQty = data.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Dashboard Penjualan</h2>

      {/* BUTTON MODE */}
      <div className="flex gap-4 mb-6">
        {["daily", "weekly", "monthly"].map(item => (
          <button
            key={item}
            onClick={() => setMode(item)}
            className={`px-6 py-2 rounded-xl capitalize ${
              mode === item
                ? "bg-green-500 text-white"
                : "bg-white shadow"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* SUMMARY */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">
            Total Produk Terjual ({mode})
          </p>
          <h3 className="text-2xl font-bold">{totalQty}</h3>
        </div>
      </div>

      {/* CHART */}
      <SalesChart
        data={data}
        label={`Grafik Penjualan ${mode}`}
      />

      {/* DETAIL TABLE */}
      <div className="bg-white p-6 rounded-xl shadow mt-8">
        <h3 className="font-bold mb-4">Rincian Produk Terjual</h3>

        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">Produk</th>
              <th>Jumlah</th>
              {mode === "daily" && <th>Total (Rp)</th>}
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index} className="border-b">
                <td className="py-2">{item.name}</td>
                <td>{item.qty}</td>
                {mode === "daily" && (
                  <td>
                    Rp {item.total.toLocaleString()}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}