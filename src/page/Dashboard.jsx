import React, { useMemo, useState } from "react";
import Header from "../components/Header";
import Main from "../components/Body";
import Footer from "../components/Footer";
import { MOCK_DB, FLOORS } from "../mock/Data";

export default function Dashboard() {
  const [floor, setFloor] = useState(1);
  const [customers, setCustomers] = useState(() => Array.from(MOCK_DB.get(1)));

  function switchFloor(n) {
    setFloor(n);
    setCustomers(Array.from(MOCK_DB.get(n)));
  }

  const total = useMemo(() => {
    const e = customers.reduce((s, c) => s + c.electric, 0);
    const w = customers.reduce((s, c) => s + c.water, 0);
    return { electric: +e.toFixed(2), water: +w.toFixed(2) };
  }, [customers]);

  return (
    <div>
      <Header />
      <div className="container">
        <div className="toolbar" style={{ justifyContent: "space-between" }}>
          <div className="toolbar">
            <span className="pill">Totals</span>
            <span className="pill">Electric: {total.electric} kWh</span>
            <span className="pill">Water: {total.water} m³</span>
          </div>
          <div className="toolbar">
            {FLOORS.map((f) => (
              <button
                key={f}
                className={`btn ${floor === f ? "primary" : ""}`}
                onClick={() => switchFloor(f)}
              >
                Floor {f}
              </button>
            ))}
          </div>
        </div>

        <Main floor={floor} customers={customers} setCustomers={setCustomers} />
      </div>
      <Footer />
    </div>
  );
}
