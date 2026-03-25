import { useState, useEffect } from "react"

function Patients(){

const [patients,setPatients] = useState([])
const [name,setName] = useState("")
const [age,setAge] = useState("")
const [gender,setGender] = useState("")
const [disease,setDisease] = useState("")

// Load patients from backend
const loadPatients = () => {
fetch("http://127.0.0.1:8000/patients")
.then(res => res.json())
.then(data => setPatients(data))
}

// Load when page opens
useEffect(() => {
loadPatients()
},[])

const addPatient = async () => {

const newPatient = {
name:name,
age:age,
gender:gender,
disease:disease
}

await fetch("http://127.0.0.1:8000/patients",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(newPatient)
})

loadPatients()

setName("")
setAge("")
setGender("")
setDisease("")
}

return(

<div style={{padding:"40px"}}>

<h1>Patients Management</h1>

<div style={{marginTop:"20px"}}>

<input
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Age"
value={age}
onChange={(e)=>setAge(e.target.value)}
/>

<select
className="input"
value={gender}
onChange={(e)=>setGender(e.target.value)}
>
<option value="">Select Gender</option>
<option value="Male">Male</option>
<option value="Female">Female</option>
<option value="Other">Other</option>
</select>

<input
placeholder="Disease"
value={disease}
onChange={(e)=>setDisease(e.target.value)}
/>

<button onClick={addPatient}>
Add Patient
</button>

</div>

<table style={{marginTop:"30px",width:"70%"}}>

<thead>
<tr>
<th>Name</th>
<th>Age</th>
<th>Gender</th>
<th>Disease</th>
</tr>
</thead>

<tbody>

{patients.map((p,index)=>(
<tr key={index}>
<td>{p.name}</td>
<td>{p.age}</td>
<td>{p.gender}</td>
<td>{p.disease}</td>
</tr>
))}

</tbody>

</table>

</div>

)

}

export default Patients