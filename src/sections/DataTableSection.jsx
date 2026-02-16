import { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import $ from 'jquery';
import 'datatables.net';

const DataTableSection = ({chartTitle}) => {
  const { data } = useSelector((state) => state.dashboard);
  const tableRef = useRef(null);

  useEffect(() => {
    if (data.length > 0) {
      if (!$.fn.DataTable.isDataTable(tableRef.current)) {
        $(tableRef.current).DataTable({
          pageLength: 5,
          lengthMenu: [[5, 10, 20], [5, 10, 20]]
        });
      }
    }
  }, [data]);

  return (
    <div className="card p-3 mt-4">
      <h5>{chartTitle}</h5>

      <table className="table table-striped" ref={tableRef}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
          </tr>
        </thead>
        <tbody>
          {data.slice(0, 10).map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.title}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTableSection;
