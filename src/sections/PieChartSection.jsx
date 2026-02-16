import { useEffect, useState } from 'react';
import { Doughnut  } from "react-chartjs-2";
import { useDispatch, useSelector } from 'react-redux';
import { fetchDashboardData } from '../features/dashboardSlice';
import {
  Chart as ChartJS,
  ArcElement, Tooltip, Legend 
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

  // Helper function to generate a random color
  const getRandomColor = () => {
    const r = Math.floor(Math.random() * 256); // 0-255
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgba(${r}, ${g}, ${b}, 1)`; // slightly transparent
  };
  // Helper function to generate a random number
   const getRandomData = () => {
    return Math.floor(Math.random() * 50); 
  };
  
const PieChartSection = ({chartTitle}) => {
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
        data: filteredData.map(() =>getRandomData()),
        backgroundColor: filteredData.map(() => getRandomColor()),
        borderColor: filteredData.map(() => 'rgb(255, 255, 255)'),
        borderWidth: 1,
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
        <Doughnut data={chartData} options={{ maintainAspectRatio: false, responsive: true }}/>
      </div>
    </div>
  );
};

export default PieChartSection;
