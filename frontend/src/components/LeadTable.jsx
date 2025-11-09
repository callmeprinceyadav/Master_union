import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function LeadTable({ items }){
  const ref = useRef(null)
  useEffect(()=>{
    const el = ref.current
    if (!el) return
    gsap.fromTo(el.querySelectorAll('tbody tr'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, stagger: .05, duration: .4 })
  }, [items])
  return (
    <div className="card">
      <div className="header"><h3>Leads</h3></div>
      <table className="table" ref={ref}>
        <thead><tr><th>Name</th><th>Company</th><th>Status</th><th>Owner</th></tr></thead>
        <tbody>
          {items.map(l=>(
            <tr key={l.id}>
              <td>{l.name}</td>
              <td>{l.company}</td>
              <td><span className="badge">{l.status}</span></td>
              <td>{l.owner?.name || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
