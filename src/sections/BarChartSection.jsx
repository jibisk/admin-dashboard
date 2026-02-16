import { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDashboardData } from '../features/dashboardSlice';
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

  // Helper function to generate a random number
   const getRandomData = () => {
    return Math.floor(Math.random() * 50); 
  };

const BarChartSection = ({chartTitle}) => {
  const dispatch = useDispatch();
  const { data } = useSelector((state) => state.dashboard);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    dispatch(fetchDashboardData(filter));
  }, [dispatch, filter]);

  const filteredData =
    filter === 'all'
      ? data.slice(0, 5)
      : data.filter((item) => item.userId === Number(filter));

  const chartData = {
    labels: filteredData.map((item) => `Post ${item.id}`),
    datasets: [
      {
        label: 'Post IDs',
        data:filteredData.map(() =>getRandomData()),
        backgroundColor: 'rgba(54,162,235,0.6)',
      },
    ],
  };

  return (
    <div className="card flex-fill p-3 d-flex flex-column">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5>{chartTitle}</h5>

        <select
          className="form-select w-25"
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="1">User 1</option>
          <option value="2">User 2</option>
        </select>
      </div>
      <div className="flex-fill" style={{ minHeight: '300px' }}>  
        <Line data={chartData} options={{ maintainAspectRatio: false, responsive: true }} />
      </div>
    </div>
  );
};

export default BarChartSection;
