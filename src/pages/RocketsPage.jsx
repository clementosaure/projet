import { useState, useEffect } from 'react';
import { getRockets } from '../api/spacex';
import RocketCard from '../components/RocketCard';

const RocketsPage = () => {
  const [rockets, setRockets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRockets = async () => {
      try {
        const data = await getRockets();
        setRockets(data);
      } catch (error) {
        console.error("Failed to fetch rockets", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRockets();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Rockets Fleet</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {rockets.map((rocket, index) => (
          <RocketCard key={rocket.id} rocket={rocket} index={index} />
        ))}
      </div>
    </div>
  );
};

export default RocketsPage;
