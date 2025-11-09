import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api.js'

export const fetchActivities = createAsyncThunk('activities/fetch', async (leadId) => {
  const { data } = await api.get(`/activities/${leadId}`)
  return data
})

const slice = createSlice({
  name: 'activities',
  initialState: { byLead: {}, status: 'idle' },
  reducers: {},
  extraReducers: (b)=>{
    b.addCase(fetchActivities.fulfilled, (s,a)=>{
      const list = a.payload
      const leadId = list[0]?.leadId || 'unknown'
      s.byLead[leadId] = list
    })
  }
})

export default slice.reducer
