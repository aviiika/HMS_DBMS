import { useState, useEffect } from "react"

function Appointments(){

const [appointments,setAppointments] = useState([])
const [patient,setPatient] = useState("")
const [specialization,setSpecialization] = useState("")
const [date,setDate] = useState("")

// Load appointments
const loadAppointments = () => {
fetch("http://127.0.0.1:8000/appointments")
.then(res=>res.json())
.then(data=>setAppointments(data))
}

useEffect(()=>{
loadAppointments()
},[])

const addAppointment = async () => {

const newAppointment = {
patient_name: patient,
specialization: specialization,
date: date
}

const res = await fetch("http://127.0.0.1:8000/appointments",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(newAppointment)
})

const data = await res.json()

// if backend returns error
if(data.error){
alert(data.error)
return
}

// append to table like doctors page
setAppointments([...appointments,data])

setPatient("")
setSpecialization("")
setDate("")
}

return(

<div style={{padding:"40px"}}>

<h1>Appointments</h1>

<input
placeholder="Patient Name"
value={patient}
onChange={(e)=>setPatient(e.target.value)}
/>

<select
value={specialization}
onChange={(e)=>setSpecialization(e.target.value)}
>

<option value="">Select Doctor Type</option>
<option value="General Physician">General Physician</option>
<option value="Cardiologist">Cardiologist</option>
<option value="Pediatrician">Pediatrician</option>
<option value="Dermatologist">Dermatologist</option>
<option value="Gynecologist">Gynecologist</option>
<option value="ENT Specialist">ENT Specialist</option>

</select>

<input
type="date"
value={date}
onChange={(e)=>setDate(e.target.value)}
/>

<button onClick={addAppointment}>
Book Appointment
</button>

<table style={{marginTop:"30px",width:"80%"}}>

<thead>
<tr>
<th>Patient</th>
<th>Doctor</th>
<th>Date</th>
</tr>
</thead>

<tbody>

{appointments.map((a,index)=>(
<tr key={index}>
<td>{a.patient_name}</td>
<td>{a.doctor_name}</td>
<td>{a.date}</td>
</tr>
))}

</tbody>

</table>

</div>

)

}

export default Appointments