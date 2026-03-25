import { useState, useEffect } from "react"

function Doctors(){

const [doctors,setDoctors] = useState([])
const [name,setName] = useState("")
const [specialization,setSpecialization] = useState("")

const loadDoctors = () => {
fetch("http://127.0.0.1:8000/doctors")
.then(res => res.json())
.then(data => setDoctors(data))
}

useEffect(()=>{
loadDoctors()
},[])

const addDoctor = async () => {

const newDoctor = {
name,
specialization
}

await fetch("http://127.0.0.1:8000/doctors",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(newDoctor)
})

loadDoctors()

setName("")
setSpecialization("")
}

return(

<div style={{padding:"40px"}}>

<h1>Doctors Management</h1>

<input
placeholder="Doctor Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Specialization"
value={specialization}
onChange={(e)=>setSpecialization(e.target.value)}
/>

<button onClick={addDoctor}>Add Doctor</button>

<table style={{marginTop:"30px",width:"60%"}}>

<thead>
<tr>
<th>Name</th>
<th>Specialization</th>
</tr>
</thead>

<tbody>

{doctors.map((d,index)=>(
<tr key={index}>
<td>{d.name}</td>
<td>{d.specialization}</td>
</tr>
))}

</tbody>

</table>

</div>

)

}

export default Doctors