function Header({ onAdd, search, setSearch }) {
  return (
    <header className="header">
      <h1>Employee Database</h1>

      <input
        placeholder="Search employee..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={onAdd}>Add Employee</button>
    </header>
  );
}

export default Header;
