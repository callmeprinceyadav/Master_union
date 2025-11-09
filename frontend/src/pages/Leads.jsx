import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { createLead } from '../features/leads/leadsSlice.js'

export default function Leads(){
  const [form,set] = useState({ name:'', email:'', phone:'', company:'' })
  const dispatch = useDispatch()

  return (
    <div className="container">
      <div className="card">
        <div className="header"><h3>Create Lead</h3></div>
        <div className="row">
          <input className="input" placeholder="Name" value={form.name} onChange={e=>set({...form, name:e.target.value})}/>
          <input className="input" placeholder="Company" value={form.company} onChange={e=>set({...form, company:e.target.value})}/>
          <input className="input" placeholder="Email" value={form.email} onChange={e=>set({...form, email:e.target.value})}/>
          <input className="input" placeholder="Phone" value={form.phone} onChange={e=>set({...form, phone:e.target.value})}/>
        </div>
        <div style={{marginTop:12}}>
          <button className="btn" onClick={()=>dispatch(createLead(form))}>Create</button>
        </div>
      </div>
    </div>
  )
}
