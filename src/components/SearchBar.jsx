import "../Styles/SearchBarStyle.css"
export default function SearchBar({
  onChange,
  onSubmit,
}) {
  return (
    <header>
      <h1>IP Address Tracker</h1>

      <form onSubmit={onSubmit}>
        <input
          onChange={(e) =>
            onChange(e.target.value)
          }
          placeholder="Search for any IP address"
        />

        <button type="submit">
          <img src="/images/icon-arrow.svg" alt="submit"  />
        </button>
      </form>
    </header>
  );
}