import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("all");

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true);
        setError(null);

        const baseFields =
          "?fields=name,region,population,flags,cca3";

        let url = "";

        const trimmedSearch = search.trim();

        if (trimmedSearch.length >= 2) {
          url = `https://restcountries.com/v3.1/name/${trimmedSearch}${baseFields}`;
        } else if (region !== "all") {
          url = `https://restcountries.com/v3.1/region/${region}${baseFields}`;
        } else {
          url = `https://restcountries.com/v3.1/all${baseFields}`;
        }

        const res = await fetch(url);

        if (!res.ok) {
          throw new Error(`Error ${res.status}`);
        }

        const data = await res.json();
        setCountries(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message);
        setCountries([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, [search, region]);

  return (
    <div className="app">
      <h1>Countries Explorer</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Search country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
        >
          <option value="all">All</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>

      {loading && <p className="status">Loading countries...</p>}

      {error && (
        <div className="status error">
          <p>Error: {error}</p>
          <button onClick={() => window.location.reload()}>
            Retry
          </button>
        </div>
      )}

      {!loading && !error && countries.length === 0 && (
        <p className="status">No results found.</p>
      )}

      <div className="countries">
        {countries.map((country) => (
          <div key={country.cca3} className="card">
            <img
              src={country.flags?.png}
              alt={country.name?.common}
            />
            <h3>{country.name?.common}</h3>
            <p>Region: {country.region}</p>
            <p>
              Population:{" "}
              {country.population?.toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;