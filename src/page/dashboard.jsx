import React from 'react';
import { Briefcase, Folder, EnvelopeOpen } from 'react-bootstrap-icons';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';

// Register chart components
ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend);

// Dummy Data
const barData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
  datasets: [
    {
      label: 'Project Count',
      data: [2, 4, 3, 5, 6],
      backgroundColor: 'rgba(0, 123, 255, 0.7)',
      borderRadius: 5
    }
  ]
};

const lineData = {
  labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
  datasets: [
    {
      label: 'Performance',
      data: [65, 72, 78, 85],
      fill: false,
      borderColor: '#28a745',
      tension: 0.4
    }
  ]
};

function Dashboard() {
  return (
    <div className="container-fluid px-3">
      <div className="fade show">
        <h2 className="mb-4 fw-bold text-primary">Dashboard Overview</h2>

        {/* Cards */}
        <div className="row mb-4">
          <div className="col-md-4 mb-3">
            <div className="card h-100 shadow-sm border-0 bg-primary text-white">
              <div className="card-body d-flex flex-column justify-content-between">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="card-title mb-0">Total Projects</h5>
                  <Folder size={28} />
                </div>
                <p className="card-text display-6 mt-3">8</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="card h-100 shadow-sm border-0 bg-success text-white">
              <div className="card-body d-flex flex-column justify-content-between">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="card-title mb-0">Experience</h5>
                  <Briefcase size={28} />
                </div>
                <p className="card-text display-6 mt-3">4 Years</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="card h-100 shadow-sm border-0 bg-warning text-dark">
              <div className="card-body d-flex flex-column justify-content-between">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="card-title mb-0">Employees</h5>
                  <EnvelopeOpen size={28} />
                </div>
                <p className="card-text display-6 mt-3">100+</p>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <h5 className="text-secondary fw-semibold mb-2">Project Completion</h5>
          <div className="progress rounded" style={{ height: '25px' }}>
            <div
              className="progress-bar progress-bar-striped progress-bar-animated bg-success"
              role="progressbar"
              style={{ width: '70%' }}
              aria-valuenow="70"
              aria-valuemin="0"
              aria-valuemax="100"
            >
              70%
            </div>
          </div>
          <small className="text-muted mt-1 d-block">Updated recently</small>
        </div>

        {/* Charts Section */}
        <div className="row">
          <div className="col-md-6 mb-4">
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h5 className="card-title mb-3">Projects per Month (Bar Chart)</h5>
                <Bar data={barData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
              </div>
            </div>
          </div>

          <div className="col-md-6 mb-4">
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h5 className="card-title mb-3">Weekly Performance (Line Chart)</h5>
                <Line data={lineData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
