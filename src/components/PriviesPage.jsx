function PreviesPage({ onClick, disabled }) {
  return (
    <button className="btn" onClick={onClick} disabled={disabled}>
      ◀ Prev Page
    </button>
  );
}

export default PreviesPage;
