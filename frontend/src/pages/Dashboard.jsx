import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import "./Dashboard.css"
import { Bar } from "react-chartjs-2"
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement } from "chart.js"

ChartJS.register(CategoryScale, LinearScale, BarElement)

function Dashboard() {



const data = {
  labels: ["Mon","Tue","Wed","Thu","Fri","Sat"],
  datasets:[
    {
      label:"Patients",
      data:[12,19,8,15,10,14],
      backgroundColor:"#2563eb"
    }
  ]
}

const [patients,setPatients] = useState([])
const [doctors,setDoctors] = useState([])
const [appointments,setAppointments] = useState([])
const TOTAL_BEDS = 50
const availableBeds = TOTAL_BEDS - patients.length
useEffect(() => {

fetch("http://127.0.0.1:8000/patients")
.then(res => res.json())
.then(data => setPatients(data))

fetch("http://127.0.0.1:8000/doctors")
.then(res=>res.json())
.then(data=>setDoctors(data))

fetch("http://127.0.0.1:8000/appointments")
.then(res=>res.json())
.then(data=>setAppointments(data))

},[])

return (
<div className="dashboard">

  <div className="sidebar">
    <h2>🏥 HMS</h2>

    <ul>
    <li><Link to="/">Dashboard</Link></li>
    <li><Link to="/patients">Patients</Link></li>
    <li><Link to="/doctors">Doctors</Link></li>
    <li><Link to="/appointments">Appointments</Link></li>
    <li><Link to="/pharmacy">Pharmacy</Link></li>
    <li><Link to="/billing">Billing</Link></li>
    </ul>
  </div>

  <div className="main">

    <h1>Hospital Dashboard</h1>

    <div className="cards">

      <div className="card">
        <h3>Total Patients</h3>
        <p>{patients.length}</p>
      </div>

      <div className="card">
        <h3>Doctors</h3>
        <p>{doctors.length}</p>
      </div>

      <div className="card">
        <h3>Appointments Today</h3>
        <p>{appointments.length}</p>
      </div>

      <div className="card">
        <h3>Available Beds</h3>
        <p>{availableBeds}</p>
      </div>

    </div>

    <div className="chart">
      <h2>Weekly Patient Visits</h2>
      <Bar data={data}/>
    </div>

    <div className="table-section">

      <h2>Recent Patients</h2>

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Disease</th>
          </tr>
        </thead>

        <tbody>

        {patients.slice(0,3).map((p,index)=>(
        <tr key={index}>
        <td>{p.id}</td>
        <td>{p.name}</td>
        <td>{p.disease}</td>
        </tr>
        ))}

        </tbody>

      </table>

    </div>

  </div>

</div>
)

}

export default Dashboard