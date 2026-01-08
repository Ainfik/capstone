import { useState } from "react";

export default function MenuPesanan({
  menus,
  cart,
  addToCart,
  removeFromCart,
}) {
  const [search, setSearch] = useState("");

  const filteredMenus = menus.filter(menu =>
    menu.name.toLowerCase().includes(search.toLowerCase())
  );

  const getQty = (id) => {
    const item = cart.find(i => i.id === id);
    return item ? item.qty : 0;
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="flex gap-6 p-6">
      {/* MENU */}
      <div className="w-2/3">
        {/* SEARCH BAR */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="🔍 Cari menu..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-4 rounded-xl shadow focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* GRID MENU */}
        <div className="grid grid-cols-3 gap-6">
          {filteredMenus.length === 0 && (
            <p className="col-span-3 text-center text-gray-500">
              Menu tidak ditemukan
            </p>
          )}

          {filteredMenus.map(menu => (
            <div key={menu.id} className="bg-white p-4 rounded-xl shadow">
              <img
                src={menu.image}
                className="rounded-xl mb-3 h-32 w-full object-cover"
              />

              <h3 className="font-semibold">{menu.name}</h3>
              <p className="text-gray-500 text-sm">
                Rp {menu.price.toLocaleString()}
              </p>

              <div className="flex items-center justify-between mt-4">
                <button
                  onClick={() => removeFromCart(menu.id)}
                  className="w-8 h-8 bg-red-500 text-white rounded-lg"
                >
                  −
                </button>

                <span className="font-semibold">
                  {getQty(menu.id)}
                </span>

                <button
                  onClick={() => addToCart(menu)}
                  className="w-8 h-8 bg-green-500 text-white rounded-lg"
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DETAIL PESANAN */}
      <div className="w-1/3 bg-white p-6 rounded-xl shadow">
        <h2 className="font-bold mb-4">Detail Pesanan</h2>

        {cart.length === 0 && (
          <p className="text-gray-400 text-sm">
            Belum ada pesanan
          </p>
        )}

        {cart.map(item => (
          <div key={item.id} className="flex justify-between mb-3">
            <span>
              {item.name} x{item.qty}
            </span>
            <span>
              Rp {(item.price * item.qty).toLocaleString()}
            </span>
          </div>
        ))}

        <hr className="my-4" />

        <div className="font-bold flex justify-between">
          <span>Total</span>
          <span>Rp {total.toLocaleString()}</span>
        </div>

        <button className="w-full bg-green-500 text-white py-3 rounded-xl mt-6">
          Bayar Sekarang
        </button>
      </div>
    </div>
  );
}