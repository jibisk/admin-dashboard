import { useEffect, useState } from 'react';
import * as echarts from "echarts";
import ReactECharts from "echarts-for-react";
import { useDispatch, useSelector } from 'react-redux';
import { fetchDashboardData } from '../features/dashboardSlice';

  // Helper function to generate a random number
   const getRandomData = () => {
    return Math.floor(Math.random() * 50); 
  };

const BarLineChartSection = ({chartTitle}) => {
  const dispatch = useDispatch();
  const { data } = useSelector((state) => state.dashboard);
  const [filter, setFilter] = useState('all');

  const filteredData =
    filter === 'all'
      ? data.slice(0, 5)
      : data.filter((item) => item.userId === Number(filter));


   const theme = {
    color: ["#03586a", "#26b99a"],
    // textStyle: {
    //   fontFamily: "Arial, Verdana, sans-serif"
    // },
    // categoryAxis: {
    //   axisLine: {
    //     lineStyle: { color: "#408829" }
    //   },
    //   splitLine: {
    //     lineStyle: { color: ["#eee"] }
    //   }
    // },
    // valueAxis: {
    //   axisLine: {
    //     lineStyle: { color: "#408829" }
    //   },
    //   splitLine: {
    //     lineStyle: { color: ["#eee"] }
    //   }
    // },
    // tooltip: {
    //   backgroundColor: "rgba(0,0,0,0.5)"
    // },
    // grid: {
    //   borderWidth: 0
    // }
  };

  useEffect(() => {
    dispatch(fetchDashboardData(filter));
    echarts.registerTheme("customTheme", theme);    
  }, [dispatch, filter]);



  const option = {
    tooltip: {
      trigger: "axis"
    },
    legend: {
      top: 30,
      left:30,
      data: ['Views', 'Posts'],
    },
    grid: {
      left: "5%",
      right: "5%",
      top: "30%",
      bottom: "10%"
    },
    
    xAxis: {
       type: 'category',
       axisTick: {
        alignWithLabel: true
      },
      // boundaryGap: false,
      data:filteredData.map((item) => 'Post ' + item.id),
    },
    yAxis: {
      type: "value"
    },
    series: [
      {
        name: "Views",
        type: "bar",
        smooth: true,
        data: filteredData.map(() =>getRandomData()),
        // markPoint: {
        //   data: [{ type: "max" }, { type: "min" }]
        // }
      },
      {
        name:'Posts',
        type:'line',
			  smooth:false,
        data:filteredData.map(() =>getRandomData()),
        markPoint :{
          data: [{ type: "max" }, { type: "min" }]
          }
     }
    ]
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
        <ReactECharts
          option={option}
          theme="customTheme"
          style={{ height: "400px", width: "100%" }}
        />
      </div>
    </div>
  );
};

export default BarLineChartSection;
