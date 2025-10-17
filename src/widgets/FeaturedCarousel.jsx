import React, {useEffect, useState, useRef} from 'react'
import { Link } from 'react-router-dom'


export default function FeaturedCarousel({items=[]}){
const [idx, setIdx] = useState(0)
const timer = useRef()


useEffect(()=>{
timer.current = setInterval(()=> setIdx(i=> (i+1)%Math.max(1,items.length)), 5000)
return ()=>clearInterval(timer.current)
},[items])


if(items.length===0) return <div className="featured-card bg-secondary" />


const active = items[idx]


return (
<div className="featured-card w-100 d-flex align-items-end" style={{backgroundImage:`url(${active.backdrop || active.poster})`, backgroundSize:'cover', backgroundPosition:'center'}}>
<div className="overlay text-white">
<h2 style={{fontWeight:700}}>{active.title}</h2>
<div className="d-flex gap-3 align-items-center">
<div className="badge bg-dark text-light">{active.genre[0]}</div>
<div className="text-muted">{active.released}</div>
</div>
<div className="mt-3">
<Link to={`/movie/${active.id}`} className="btn btn-danger me-2">Watch Now</Link>
<Link to={`/movie/${active.id}`} className="btn btn-outline-light">Details</Link>
</div>
</div>
</div>
)
}