import React, {useEffect, useState} from 'react'
import MovieCard from '../widgets/MovieCard'
import { fetchMovies } from '../services/mockApi'


export default function CategoryRow({title, category}){
const [items, setItems] = useState([])
useEffect(()=>{
fetchMovies({page:1, category}).then(r=>setItems(r.items))
},[category])


return (
<div className="mt-4">
<h5 className="mb-2">{title}</h5>
<div className="carousel-row">
{items.map(m=> <MovieCard key={m.id} movie={m} small />)}
</div>
</div>
)
}