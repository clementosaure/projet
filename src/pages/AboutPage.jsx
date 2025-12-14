import { useState, useEffect } from 'react';
import { getCompany, getRoadster } from '../api/spacex';
import { motion } from 'framer-motion';

const AboutPage = () => {
  const [company, setCompany] = useState(null);
  const [roadster, setRoadster] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [companyData, roadsterData] = await Promise.all([
          getCompany(),
          getRoadster()
        ]);
        setCompany(companyData);
        setRoadster(roadsterData);
      } catch (error) {
        console.error("Failed to fetch about data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      {/* Company Section */}
      <section>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-900/40 backdrop-blur-sm border border-white/10 rounded-2xl p-8"
        >
          <h1 className="text-4xl font-bold text-white mb-6">About SpaceX</h1>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-3xl">
            {company.summary}
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/5 p-4 rounded-xl">
              <div className="text-gray-500 text-sm uppercase mb-1">Founded</div>
              <div className="text-2xl font-bold text-white">{company.founded}</div>
              <div className="text-sm text-gray-400">by {company.founder}</div>
            </div>
            <div className="bg-white/5 p-4 rounded-xl">
              <div className="text-gray-500 text-sm uppercase mb-1">Employees</div>
              <div className="text-2xl font-bold text-white">{company.employees.toLocaleString()}</div>
            </div>
            <div className="bg-white/5 p-4 rounded-xl">
              <div className="text-gray-500 text-sm uppercase mb-1">Vehicles</div>
              <div className="text-2xl font-bold text-white">{company.vehicles}</div>
            </div>
            <div className="bg-white/5 p-4 rounded-xl">
              <div className="text-gray-500 text-sm uppercase mb-1">Launch Sites</div>
              <div className="text-2xl font-bold text-white">{company.launch_sites}</div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10 flex flex-wrap gap-6 text-gray-400">
            <div>
              <span className="block text-xs uppercase text-gray-500 mb-1">CEO</span>
              <span className="text-white">{company.ceo}</span>
            </div>
            <div>
              <span className="block text-xs uppercase text-gray-500 mb-1">COO</span>
              <span className="text-white">{company.coo}</span>
            </div>
            <div>
              <span className="block text-xs uppercase text-gray-500 mb-1">CTO</span>
              <span className="text-white">{company.cto}</span>
            </div>
            <div>
              <span className="block text-xs uppercase text-gray-500 mb-1">Headquarters</span>
              <span className="text-white">{company.headquarters.address}, {company.headquarters.city}, {company.headquarters.state}</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Roadster Section */}
      <section>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-900/40 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8">
              <h2 className="text-3xl font-bold text-white mb-4">Starman & Roadster</h2>
              <p className="text-gray-300 mb-6 leading-relaxed">
                {roadster.details}
              </p>
              
              <div className="space-y-4">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-gray-400">Speed</span>
                  <span className="text-white font-mono">{Math.round(roadster.speed_kph).toLocaleString()} km/h</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-gray-400">Distance from Earth</span>
                  <span className="text-white font-mono">{Math.round(roadster.earth_distance_km).toLocaleString()} km</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-gray-400">Distance from Mars</span>
                  <span className="text-white font-mono">{Math.round(roadster.mars_distance_km).toLocaleString()} km</span>
                </div>
                <div className="flex justify-between pb-2">
                  <span className="text-gray-400">Orbit Type</span>
                  <span className="text-white">{roadster.orbit_type}</span>
                </div>
              </div>
            </div>
            <div className="relative h-64 lg:h-auto">
              <img 
                src={roadster.flickr_images[0]} 
                alt="Tesla Roadster in Space" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/50 to-transparent lg:bg-gradient-to-l" />
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default AboutPage;
