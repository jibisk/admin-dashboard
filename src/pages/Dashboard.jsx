import BarChartSection from '../sections/BarChartSection';
import BarLineChartSection from '../sections/BarLineChartSection';
import DataTableSection from '../sections/DataTableSection';
import PieChartSection from '../sections/PieChartSection';

const Dashboard = () => {
  return (
    <>
        <div className="container mt-4">
          <h2 className="mb-4">Dashboard</h2>
          <div className="row mt-4">
        <div className="col-md-6 d-flex align-items-stretch">
          <BarChartSection chartTitle="Posts Bar Chart" />
        </div>
        <div className="col-md-6 d-flex align-items-stretch">
          <PieChartSection chartTitle="Doughnut Chart" />
        </div>
      </div>
      <div className="mt-4">
         <BarLineChartSection chartTitle="line/ bar chart" />
      </div>
      <div className="mt-4">
         <DataTableSection chartTitle="Posts Table" />
      </div>
    </div>
         
    </>
  );
};

export default Dashboard;
