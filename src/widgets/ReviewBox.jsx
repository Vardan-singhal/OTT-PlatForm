import React, {useState} from 'react'
import { saveReview } from '../utils/localStorage'


export default function ReviewBox({movieId, onNew}){
const [rating, setRating] = useState(5)
const [comment, setComment] = useState('')
const [name, setName] = useState('')


function submit(){
if(!comment.trim()) return alert('Please enter a comment')
const r = {rating, comment:comment.slice(0,250), username: name || 'You', date: new Date().toISOString()}
saveReview(movieId, r)
setComment('')
setRating(5)
if(onNew) onNew()
}


return (
<div className="card p-3 mt-2">
<div className="d-flex gap-2">
<input className="form-control form-control-sm" placeholder="Your name (optional)" value={name} onChange={e=>setName(e.target.value)} />
<select className="form-select form-select-sm" value={rating} onChange={e=>setRating(Number(e.target.value))} style={{width:100}}>
<option value={5}>5 ★</option>
<option value={4}>4 ★</option>
<option value={3}>3 ★</option>
<option value={2}>2 ★</option>
<option value={1}>1 ★</option>
</select>
</div>
<textarea className="form-control mt-2" rows={3} value={comment} onChange={e=>setComment(e.target.value)} maxLength={250} placeholder="Write a short review (max 250 chars)" />
<div className="d-flex justify-content-end mt-2">
<button className="btn btn-sm btn-danger" onClick={submit}>Submit Review</button>
</div>
</div>
)
}