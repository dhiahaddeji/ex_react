import { useEffect, useState } from "react"
import { getProperties } from "../api/api"
import Property from "./Property"

function Properties(){

const [properties,setProperties]=useState([])
const [min,setMin]=useState("")
const [max,setMax]=useState("")

useEffect(()=>{

getProperties()
.then(res=>setProperties(res.data))

},[])

const filtered = properties.filter(p => {

return(
(min==="" || p.price >= min) &&
(max==="" || p.price <= max)
)

})

return(

<div className="container">

<h2 className="mt-3">Liste des propriétés</h2>

<div className="d-flex gap-2 mb-3">

<input
className="form-control"
placeholder="prix minimum"
onChange={(e)=>setMin(e.target.value)}
/>

<input
className="form-control"
placeholder="prix maximum"
onChange={(e)=>setMax(e.target.value)}
/>

</div>

{
filtered.map(p =>(

<Property key={p.id} property={p}/>

))
}

</div>

)

}

export default Properties