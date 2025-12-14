import { useState, useEffect } from 'react';
import { getCrew } from '../api/spacex';
import CrewCard from '../components/CrewCard';

const CrewPage = () => {
  const [crew, setCrew] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCrew = async () => {
      try {
        const data = await getCrew();
        setCrew(data);
      } catch (error) {
        console.error("Failed to fetch crew", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCrew();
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
      <h1 className="text-3xl font-bold text-white mb-8">Astronaut Crew</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {crew.map((member, index) => (
          <CrewCard key={member.id} member={member} index={index} />
        ))}
      </div>
    </div>
  );
};

export default CrewPage;