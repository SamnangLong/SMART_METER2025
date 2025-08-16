function DateBar({ date, setDate }) {
  // Guard: if no date provided, use today's date
  const safeDate = date ? new Date(date) : new Date();
  const dstr = safeDate.toLocaleDateString("en-GB"); // DD/MM/YYYY

  function prev() {
    const d = new Date(safeDate);
    d.setDate(d.getDate() - 1);
    setDate(d);
  }

  function next() {
    const d = new Date(safeDate);
    d.setDate(d.getDate() + 1);
    setDate(d);
  }

  return (
    <div className="datebar">
      <button className="btn" onClick={prev}>
        ◀ Prev Day
      </button>
      <span className="pill">{dstr}</span>
      <button className="btn" onClick={next}>
        Next Day ▶
      </button>
    </div>
  );
}

export default DateBar;
