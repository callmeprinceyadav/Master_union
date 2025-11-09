import { createSlice } from '@reduxjs/toolkit'

const slice = createSlice({
  name: 'notifications',
  initialState: { items: [] },
  reducers: {
    pushNotification: (state, action)=>{ state.items.unshift({ id: Date.now(), ...action.payload }) }
  }
})

export const { pushNotification } = slice.actions
export default slice.reducer
