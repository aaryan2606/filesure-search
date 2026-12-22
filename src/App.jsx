import { useEffect, useMemo, useState } from 'react'
import Fuse from 'fuse.js'
import Papa from 'papaparse'
import './App.css'

function App() {
  const [companies, setCompanies] = useState([])
  const [search, setSearch] = useState('')
  const [selectedState, setSelectedState] = useState('All')
const [selectedStatus, setSelectedStatus] = useState('All')
const [visibleCount, setVisibleCount] = useState(20)
useEffect(() => {
  setVisibleCount(20)
}, [search, selectedState, selectedStatus])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Load company data when the application starts
  useEffect(() => {
    fetch('/data/companies.csv')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Unable to load company data')
        }
        return response.text()
      })
      .then((csvText) => {
        const result = Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          transformHeader: (header) => header.trim(),
        })

        if (result.errors.length > 0) {
          throw new Error('There was a problem reading the CSV file')
        }

        setCompanies(result.data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  // Search current name, old name and company number
  
const states = useMemo(() => {
  return [...new Set(companies.map((company) => company.state).filter(Boolean))].sort()
}, [companies])

const statuses = useMemo(() => {
  return [...new Set(companies.map((company) => company.status).filter(Boolean))].sort()
}, [companies])
  const fuse = useMemo(() => {
  return new Fuse(companies, {
    keys: [
      { name: 'name', weight: 0.5 },
      { name: 'old_name', weight: 0.3 },
      { name: 'company_number', weight: 0.2 },
    ],
    threshold: 0.35,
    ignoreLocation: true,
    minMatchCharLength: 2,
  })
}, [companies])

const filteredCompanies = useMemo(() => {
  const query = search.trim()

  let results = query
    ? fuse.search(query).map((result) => result.item)
    : companies

  if (selectedState !== 'All') {
    results = results.filter(
      (company) => company.state === selectedState
    )
  }

  if (selectedStatus !== 'All') {
    results = results.filter(
      (company) => company.status === selectedStatus
    )
  }

  return results
}, [fuse, search, companies, selectedState, selectedStatus])
const visibleCompanies = filteredCompanies.slice(0, visibleCount)


  return (
    <main className="app">
      <header className="header">
        <h1>FileSure</h1>
        <p>Indian Company Search</p>
      </header>
{!loading && !error && (
  <section className="stats-strip">
    <div className="stat-item">
      <h3>{companies.length}</h3>
      <p>Companies Listed</p>
    </div>

    <div className="stat-item">
      <h3>{states.length}</h3>
      <p>States Covered</p>
    </div>

    <div className="stat-item">
      <h3>{statuses.length}</h3>
      <p>Company Statuses</p>
    </div>
  </section>
)}
      <section className="search-section">
        <h2>Find a Company</h2>
        <p>Search using a company name, previous name or CIN.</p>

        <div className="search-input-wrapper">
  <input
    type="search"
    placeholder="Enter company name or CIN..."
    value={search}
    onChange={(event) => setSearch(event.target.value)}
  />

  {search && (
    <button
      className="clear-search"
      onClick={() => setSearch('')}
      aria-label="Clear search"
    >
      ×
    </button>
  )}
</div>
<div className="filters">
  <select
    value={selectedState}
    onChange={(event) => setSelectedState(event.target.value)}
  >
    <option value="All">All States</option>
    {states.map((state) => (
      <option key={state} value={state}>
        {state}
      </option>
    ))}
  </select>

  <select
    value={selectedStatus}
    onChange={(event) => setSelectedStatus(event.target.value)}
  >
    <option value="All">All Statuses</option>
    {statuses.map((status) => (
      <option key={status} value={status}>
        {status}
      </option>
    ))}
  </select>
</div>
<button
  className="clear-filters"
  onClick={() => {
    setSearch('')
    setSelectedState('All')
    setSelectedStatus('All')
  }}
>
  Clear Filters
</button>
        {loading && <p>Loading company database...</p>}

        {error && <p className="error">{error}</p>}

        {!loading && !error && (
         <p className="result-count">
  {search.trim() || selectedState !== 'All' || selectedStatus !== 'All'
    ? `Showing ${Math.min(visibleCount, filteredCompanies.length)} of ${filteredCompanies.length} matching companies`
    : `${companies.length} companies available`}
</p>
        )}
      </section>

      {(search.trim() || selectedState !== 'All' || selectedStatus !== 'All') &&
  !loading &&
  !error && (
        <section className="results">
          {filteredCompanies.length === 0 ? (
            <p>No matching companies found.</p>
          ) : (
            visibleCompanies.map((company, index) => (
              <article className="company-card" key={company.company_number || index}>
                <h3>{company.name}</h3>

<div className="company-details">
  <p>
    <strong>CIN:</strong> {company.company_number}
  </p>

  <p>
    <strong>State:</strong> {company.state}
  </p>

  <p>
    <strong>Status:</strong>{' '}
    <span className={`status-badge ${company.status.toLowerCase().replace(/\s+/g, '-')}`}>
      {company.status}
    </span>
  </p>

  <p>
    <strong>Incorporated:</strong> {company.incorporated}
  </p>

  <p>
    <strong>Paid-up Capital:</strong> ₹
    {Number(company.paid_up_capital_inr || 0).toLocaleString('en-IN')}
  </p>

  {company.old_name && (
    <p>
      <strong>Former name:</strong> {company.old_name}
    </p>
  )}
</div>
              </article>
            ))
          )}

          {visibleCount < filteredCompanies.length && (
            <button
              className="load-more"
              onClick={() => setVisibleCount((previous) => previous + 20)}
            >
              Load More
            </button>
          )}
        </section>
      )}
    </main>
  )
}

export default App