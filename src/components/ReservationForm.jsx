import { useParams, useNavigate } from "react-router-dom"
import { useState } from "react"
import { updateProperty } from "../api/api"

function ReservationForm(){

const {id}=useParams()

const navigate=useNavigate()

const [name,setName]=useState("")
const [phone,setPhone]=useState("")
const [start,setStart]=useState("")
const [end,setEnd]=useState("")

const handleSubmit= async (e)=>{

e.preventDefault()

const days = Math.ceil(
(new Date(end)-new Date(start))
/ (1000*60*60*24)
)

await updateProperty(id,{
available:false
})

alert(`${name} votre réservation est confirmée`)

setTimeout(()=>{

navigate("/")

},5000)

}

return(

<div className="container">

<h3>Réserver la propriété</h3>

<form onSubmit={handleSubmit}>

<input
className="form-control mb-2"
placeholder="Nom"
onChange={(e)=>setName(e.target.value)}
/>

<input
className="form-control mb-2"
placeholder="Téléphone"
onChange={(e)=>setPhone(e.target.value)}
/>

<input
className="form-control mb-2"
type="date"
onChange={(e)=>setStart(e.target.value)}
/>

<input
className="form-control mb-2"
type="date"
onChange={(e)=>setEnd(e.target.value)}
/>

<button className="btn btn-primary">

Valider

</button>

</form>

</div>

)

}

export default ReservationForm