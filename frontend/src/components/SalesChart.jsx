import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { motion } from 'framer-motion'

export default function SalesChart({ data }){
  return (
    <motion.div className="card" initial={{opacity:0, scale: .98}} animate={{opacity:1, scale:1}}>
      <div className="header"><h3>Pipeline Velocity</h3></div>
      <div style={{width:'100%', height:260}}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#6cf4f7" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}
