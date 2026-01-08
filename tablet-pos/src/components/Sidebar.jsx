export default function Sidebar({ open, setOpen, active, setActive }) {
  if (!open) return null;

  return (
    <>
      {/* OVERLAY */}
      <div
        onClick={() => setOpen(false)}
        className="fixed inset-0 bg-black/40 z-40"
      />

      {/* SIDEBAR */}
      <div className="fixed left-0 top-0 w-64 h-full bg-white z-50 shadow-lg p-6 animate-slide">
        <h1 className="text-xl font-bold mb-8">Tablet POS</h1>

        <button
          onClick={() => {
            setActive("menu");
            setOpen(false);
          }}
          className={`w-full text-left p-2 rounded-xl text-sm mb-2 ${
            active === "menu"
              ? "bg-green-500 text-white"
              : "hover:bg-gray-100"
          }`}
        >
           Menu
        </button>

        <button
          onClick={() => {
            setActive("dashboard");
            setOpen(false);
          }}
          className={`w-full text-left p-2 rounded-xl text-sm ${
            active === "dashboard"
              ? "bg-green-500 text-white"
              : "hover:bg-gray-100"
          }`}
        >
           Dashboard
        </button>
      </div>
    </>
  );
}