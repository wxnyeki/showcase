// Handles real-time filtering of projects based on user input

function SearchBar({ searchTerm, setSearchTerm }) {

  return (
    // Search container wrapper
    <div className="mb-3">

      {/* Search input field */}
      <input
        className="w-full border p-2 rounded text-sm 
                   focus:outline-none focus:ring-2 focus:ring-orange-400
                   transition"
        placeholder="Search projects..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

    </div>
  );
}

export default SearchBar;