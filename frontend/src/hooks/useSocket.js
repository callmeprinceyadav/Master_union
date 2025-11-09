import { useEffect } from 'react'
import { io } from 'socket.io-client'
import { useDispatch } from 'react-redux'
import { pushNotification } from '../features/notifications/notificationsSlice.js'

const socketUrl = (import.meta.env.VITE_API_URL || 'http://localhost:8080').replace('/api/v1','')

export default function useSocket(){
  const dispatch = useDispatch()
  useEffect(()=>{
    const socket = io(socketUrl, { transports: ['websocket'] })
    socket.on('notification', (payload)=>{
      dispatch(pushNotification(payload))
    })
    socket.on('activity', (payload)=>{
      dispatch(pushNotification({ message: `New activity: ${payload.type}` }))
    })
    return ()=> socket.disconnect()
  }, [dispatch])
}
