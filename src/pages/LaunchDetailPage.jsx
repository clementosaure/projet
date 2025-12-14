import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getLaunchById } from '../api/spacex';
import { format } from 'date-fns';

const LaunchDetailPage = () => {
  const { id } = useParams();
  const [launch, setLaunch] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLaunch = async () => {
      try {
        const data = await getLaunchById(id);
        setLaunch(data);
      } catch (error) {
        console.error("Failed to fetch launch details", error);
      } finally {
        setLoading(false);
      }
    };

    fetchLaunch();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!launch) {
    return <div className="text-center py-12 text-gray-500">Launch not found.</div>;
  }

  const {
    name,
    date_utc,
    success,
    details,
    links,
    rocket,
    launchpad,
    payloads,
    flight_number
  } = launch;

  const statusColor = success === true
    ? 'bg-green-500 text-white'
    : success === false
      ? 'bg-red-500 text-white'
      : 'bg-gray-500 text-white';

  return (
    <div className="max-w-4xl mx-auto">
      <Link 
        to="/" 
        className="group inline-flex items-center px-5 py-2.5 mb-8 text-sm font-medium text-gray-300 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:text-white hover:border-cyan-500/30 hover:shadow-[0_0_20px_-5px_rgba(34,211,238,0.2)] transition-all duration-300"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 transition-transform duration-300 group-hover:-translate-x-1" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
        </svg>
        Back to Launches
      </Link>

      <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 shadow-2xl">
        <div className="relative h-64 md:h-96 bg-gray-950">
          {links.youtube_id ? (
             <iframe
               className="w-full h-full"
               src={`https://www.youtube.com/embed/${links.youtube_id}`}
               title="YouTube video player"
               frameBorder="0"
               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
               allowFullScreen
             ></iframe>
          ) : links.patch.large ? (
            <img
              src={links.patch.large}
              alt={name}
              className="w-full h-full object-contain p-8"
            />
          ) : (
             <div className="w-full h-full flex items-center justify-center text-gray-700">
               <span className="text-6xl">🚀</span>
             </div>
          )}
        </div>

        <div className="p-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
              <div className="text-gray-500 text-sm font-mono mb-1">
                FLIGHT #{flight_number} • {format(new Date(date_utc), 'MMMM d, yyyy, h:mm a')}
              </div>
              <h1 className="text-4xl font-bold text-white">{name}</h1>
            </div>
            <div className={`mt-4 md:mt-0 px-4 py-2 rounded-full font-bold uppercase tracking-wider ${statusColor}`}>
              {success === true ? 'Success' : success === false ? 'Failure' : 'Upcoming'}
            </div>
          </div>

          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            {details || "No mission details available for this launch."}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-white/10 pt-8">
            {/* Rocket Details */}
            <div className="bg-white/5 rounded-xl p-6 backdrop-blur-sm border border-white/5">
              <h3 className="text-cyan-400 font-bold uppercase tracking-wider text-sm mb-4 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                </svg>
                Rocket Information
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Name</span>
                  <span className="text-white font-medium">{rocket?.name || 'Unknown'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Type</span>
                  <span className="text-white font-medium">{rocket?.type || 'Unknown'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Stages</span>
                  <span className="text-white font-medium">{rocket?.stages || 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Boosters</span>
                  <span className="text-white font-medium">{rocket?.boosters || 0}</span>
                </div>
                <div className="mt-4 text-sm text-gray-300 leading-relaxed border-t border-white/10 pt-3">
                  {rocket?.description}
                </div>
              </div>
            </div>

            {/* Launchpad Details */}
            <div className="bg-white/5 rounded-xl p-6 backdrop-blur-sm border border-white/5">
              <h3 className="text-cyan-400 font-bold uppercase tracking-wider text-sm mb-4 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                Launch Site
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Site Name</span>
                  <span className="text-white font-medium text-right">{launchpad?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Location</span>
                  <span className="text-white font-medium text-right">{launchpad?.locality}, {launchpad?.region}</span>
                </div>
                <div className="mt-4 text-sm text-gray-300 leading-relaxed border-t border-white/10 pt-3">
                  {launchpad?.details}
                </div>
              </div>
            </div>
          </div>

          {/* Payloads Section */}
          {payloads && payloads.length > 0 && (
            <div className="mt-8 bg-white/5 rounded-xl p-6 backdrop-blur-sm border border-white/5">
              <h3 className="text-cyan-400 font-bold uppercase tracking-wider text-sm mb-4 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
                </svg>
                Payloads
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-gray-400">
                      <th className="pb-3 font-medium">Name</th>
                      <th className="pb-3 font-medium">Type</th>
                      <th className="pb-3 font-medium">Orbit</th>
                      <th className="pb-3 font-medium">Mass (kg)</th>
                      <th className="pb-3 font-medium">Customers</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {payloads.map((payload) => (
                      <tr key={payload.id} className="group hover:bg-white/5 transition-colors">
                        <td className="py-3 text-white font-medium">{payload.name}</td>
                        <td className="py-3 text-gray-300">{payload.type}</td>
                        <td className="py-3 text-gray-300">{payload.orbit}</td>
                        <td className="py-3 text-gray-300">{payload.mass_kg ? `${payload.mass_kg} kg` : 'N/A'}</td>
                        <td className="py-3 text-gray-300">{payload.customers.join(', ')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Links Section */}
          <div className="mt-8 flex flex-wrap gap-4">
            {links.article && (
              <a 
                href={links.article} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-cyan-400 hover:text-cyan-300 transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                </svg>
                Read Article
              </a>
            )}
            {links.wikipedia && (
              <a 
                href={links.wikipedia} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-cyan-400 hover:text-cyan-300 transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                </svg>
                Wikipedia
              </a>
            )}
            {links.webcast && (
              <a 
                href={links.webcast} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-cyan-400 hover:text-cyan-300 transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
                Watch Webcast
              </a>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default LaunchDetailPage;
