import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchLeads } from '../features/leads/leadsSlice.js'
import KpiCards from '../components/KpiCards.jsx'
import SalesChart from '../components/SalesChart.jsx'
import LeadTable from '../components/LeadTable.jsx'
import useSocket from '../hooks/useSocket.js'

export default function Dashboard(){
  const dispatch = useDispatch()
  const leads = useSelector(s=>s.leads.items)
  const notifications = useSelector(s=>s.notifications.items)
  useSocket()

  useEffect(()=>{ dispatch(fetchLeads()) }, [dispatch])

  const kpis = [
    { label: 'Open Leads', value: leads.length },
    { label: 'Won This Week', value: 7 },
    { label: 'Avg. Response (h)', value: 3.2 },
  ]

  const chart = [
    { name: 'Mon', value: 12 },
    { name: 'Tue', value: 15 },
    { name: 'Wed', value: 20 },
    { name: 'Thu', value: 17 },
    { name: 'Fri', value: 26 },
  ]

  return (
    <div className="container">
      <div className="header">
        <h1>Next‑Gen CRM</h1>
        <nav>
          <a href="#">Dashboard</a>
          <a href="#">Leads</a>
        </nav>
      </div>

      <KpiCards data={kpis} />

      <div className="row" style={{marginTop:18}}>
        <SalesChart data={chart} />
        <div className="card">
          <div className="header"><h3>Live Notifications</h3></div>
          <ul>
            {notifications.map(n=>(<li key={n.id} style={{marginBottom:8}}>{n.message}</li>))}
          </ul>
        </div>
      </div>

      <div style={{marginTop:18}}>
        <LeadTable items={leads} />
      </div>
    </div>
  )
}
