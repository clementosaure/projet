import { useState, useEffect } from 'react';
import { getPastLaunches } from '../api/spacex';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const AnalyticsPage = () => {
  const [launches, setLaunches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getPastLaunches();
        setLaunches(data);
      } catch (error) {
        console.error("Failed to fetch analytics data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  const launchesByYear = launches.reduce((acc, launch) => {
    const year = new Date(launch.date_utc).getFullYear();
    acc[year] = (acc[year] || 0) + 1;
    return acc;
  }, {});

  const barChartData = Object.keys(launchesByYear)
    .sort()
    .map(year => ({
      year,
      count: launchesByYear[year]
    }));

  const successCount = launches.filter(l => l.success).length;
  const failureCount = launches.filter(l => !l.success).length;
  
  const pieChartData = [
    { name: 'Success', value: successCount },
    { name: 'Failure', value: failureCount }
  ];

  const COLORS = ['#10B981', '#EF4444']; // Green, Red

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Analytics Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 shadow-lg">
          <h2 className="text-xl font-bold text-white mb-6">Launches per Year</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="year" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#F3F4F6' }}
                  itemStyle={{ color: '#F3F4F6' }}
                />
                <Legend />
                <Bar dataKey="count" fill="#3B82F6" name="Number of Launches" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 shadow-lg">
          <h2 className="text-xl font-bold text-white mb-6">Success vs Failure</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#F3F4F6' }}
                   itemStyle={{ color: '#F3F4F6' }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 text-center">
          <div className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-2">Total Launches</div>
          <div className="text-4xl font-bold text-white">{launches.length}</div>
        </div>
        <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 text-center">
          <div className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-2">Success Rate</div>
          <div className="text-4xl font-bold text-green-400">
            {((successCount / launches.length) * 100).toFixed(1)}%
          </div>
        </div>
        <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 text-center">
           <div className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-2">Latest Year</div>
           <div className="text-4xl font-bold text-blue-400">
             {barChartData.length > 0 ? barChartData[barChartData.length - 1].year : 'N/A'}
           </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
