import { useState, useEffect } from 'react';
import { getLaunches } from '../api/spacex';
import LaunchCard from '../components/LaunchCard';

const LaunchesPage = () => {
  const [launches, setLaunches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, success, failure, upcoming
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);

  const [debouncedSearch, setDebouncedSearch] = useState(search);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchLaunches = async () => {
    setLoading(true);
    try {
      const query = {
        query: {},
        options: {
          limit: 12,
          page: page,
          sort: { date_utc: 'desc' },
          populate: ['payloads', 'rocket', 'launchpad']
        }
      };

      if (filter === 'success') {
        query.query.success = true;
      } else if (filter === 'failure') {
        query.query.success = false;
      } else if (filter === 'upcoming') {
        query.query.upcoming = true;
      }

      if (debouncedSearch) {
        query.query.name = { $regex: debouncedSearch, $options: 'i' };
      }

      const data = await getLaunches(query);
      setLaunches(data.docs);
      setHasNextPage(data.hasNextPage);
    } catch (error) {
      console.error("Failed to fetch launches", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLaunches();
  }, [page, filter, debouncedSearch]);

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    setPage(1);
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  return (
    <div>
      <div className="flex flex-col xl:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-white">Launches</h1>
        
        <div className="w-full md:w-auto">
          <div className="flex flex-col md:flex-row bg-gray-900/40 backdrop-blur-md border border-white/10 rounded-2xl p-1.5 gap-1.5 shadow-xl">
            <div className="relative group flex-1 md:w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400 group-focus-within:text-cyan-400 transition-colors" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search missions..."
                value={search}
                onChange={handleSearchChange}
                className="bg-transparent border-none text-white text-sm focus:ring-0 block w-full pl-10 p-2.5 placeholder-gray-500 h-full"
              />
            </div>

            <div className="hidden md:block w-px bg-white/10 my-1"></div>

            <div className="flex bg-gray-800/50 rounded-xl p-1">
              {['all', 'success', 'failure', 'upcoming'].map((f) => (
                <button
                  key={f}
                  onClick={() => handleFilterChange(f)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    filter === f 
                      ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/25' 
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {launches.map((launch, index) => (
              <LaunchCard key={launch.id} launch={launch} index={index} />
            ))}
          </div>

          {launches.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No launches found matching your criteria.
            </div>
          )}

          <div className="flex justify-center mt-12 space-x-4">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 bg-gray-900/50 border border-white/10 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/5 hover:border-cyan-500/30 transition-all text-gray-300"
            >
              Previous
            </button>
            <span className="px-4 py-2 text-gray-400">Page {page}</span>
            <button
              onClick={() => setPage(p => p + 1)}
              disabled={!hasNextPage}
              className="px-4 py-2 bg-gray-900/50 border border-white/10 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/5 hover:border-cyan-500/30 transition-all text-gray-300"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default LaunchesPage;
