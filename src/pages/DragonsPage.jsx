import { useState, useEffect } from 'react';
import { getDragons } from '../api/spacex';
import DragonCard from '../components/DragonCard';

const DragonsPage = () => {
  const [dragons, setDragons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDragons = async () => {
      try {
        const data = await getDragons();
        setDragons(data);
      } catch (error) {
        console.error("Failed to fetch dragons", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDragons();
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
      <h1 className="text-3xl font-bold text-white mb-8">Dragon Spacecraft</h1>
      
      <div className="space-y-12">
        {dragons.map((dragon, index) => (
          <DragonCard key={dragon.id} dragon={dragon} index={index} />
        ))}
      </div>
    </div>
  );
};

export default DragonsPage;
