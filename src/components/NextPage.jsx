function NextPage({ onClick, disabled }) {
  return (
    <button className="btn" onClick={onClick} disabled={disabled}>
      Next Page ▶
    </button>
  );
}

export default NextPage;
