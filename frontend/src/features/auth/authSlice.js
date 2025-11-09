import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api.js'

export const login = createAsyncThunk('auth/login', async (payload) => {
  const { data } = await api.post('/auth/login', payload)
  localStorage.setItem('token', data.token)
  return data
})

const slice = createSlice({
  name: 'auth',
  initialState: { user: null, token: localStorage.getItem('token') || null, status: 'idle', error: null },
  reducers: {
    logout: (state) => { state.user=null; state.token=null; localStorage.removeItem('token') }
  },
  extraReducers: (b) => {
    b.addCase(login.pending, (s)=>{s.status='loading'})
     .addCase(login.fulfilled, (s,a)=>{s.status='succeeded'; s.user=a.payload.user; s.token=a.payload.token})
     .addCase(login.rejected, (s,a)=>{s.status='failed'; s.error=a.error.message})
  }
})

export const { logout } = slice.actions
export default slice.reducer
