import React from 'react'
import { motion } from 'framer-motion'

export default function KpiCards({ data }){
  return (
    <div className="kpi">
      {data.map((k,i)=>(
        <motion.div key={i} className="item" initial={{ y: 20, opacity: 0 }} animate={{ y:0, opacity: 1 }} transition={{ delay: i*0.1 }}>
          <div style={{fontSize:12, color:'var(--muted)'}}>{k.label}</div>
          <div style={{fontSize:28, fontWeight:800}}>{k.value}</div>
        </motion.div>
      ))}
    </div>
  )
}
