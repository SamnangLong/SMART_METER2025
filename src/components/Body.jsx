import React, { useMemo, useState } from "react";
import Card from "./Cards";
import Graph from "./Graph";
import DateBar from "./DateBar";
import PreviesPage from "./PriviesPage";
import NextPage from "./NextPage";
import ExcelForm from "./ExcelForm";
import {
  exportFloorAsExcel,
  exportFloorAsCSV,
  exportFloorAsPDF,
} from "../utils/exporters";

function Body({ floor, customers, setCustomers }) {
  const [page, setPage] = useState(0); // 0 or 1
  const [activeGraph, setActiveGraph] = useState(null); // customer id
  const [date, setDate] = useState(new Date());

  const dateStr = useMemo(() => {
    const d = date;
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yy = String(d.getFullYear()).slice(-2);
    return `${dd}-${mm}-${yy}`;
  }, [date]);

  const start = page * 15;
  const pageCustomers = customers.slice(start, start + 15);

  function rename(id, newName) {
    setCustomers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, name: newName } : c))
    );
  }

  function openGraph(id) {
    setActiveGraph(id);
  }

  const activeCustomer = customers.find((c) => c.id === activeGraph);

  return (
    <div>
      <DateBar date={date} setDate={setDate} />

      <div className="card-grid" style={{ marginTop: 12 }}>
        {pageCustomers.map((c) => (
          <Card
            key={c.id}
            customer={c}
            onRename={(name) => rename(c.id, name)}
            onOpenGraph={() => openGraph(c.id)}
          />
        ))}
      </div>

      <div className="toolbar" style={{ justifyContent: "space-between" }}>
        <ExcelForm
          onExportExcel={() =>
            exportFloorAsExcel({ floor, dateStr, customers: pageCustomers })
          }
          onExportCSV={() =>
            exportFloorAsCSV({ floor, dateStr, customers: pageCustomers })
          }
          onExportPDF={() =>
            exportFloorAsPDF({ floor, dateStr, customers: pageCustomers })
          }
        />
        <div className="nav-pager">
          <PreviesPage
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
          />
          <span className="pill">
            Floor {floor} – Page {page + 1}/2
          </span>
          <NextPage
            onClick={() => setPage((p) => Math.min(1, p + 1))}
            disabled={page === 1}
          />
        </div>
      </div>

      {/* {activeCustomer && (
        <Graph
          title={`${activeCustomer.name} – ${dateStr}`}
          series={activeCustomer.series}
        />
      )} */}
    </div>
  );
}

export default Body;
