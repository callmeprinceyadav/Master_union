import { configureStore } from '@reduxjs/toolkit'
import auth from '../features/auth/authSlice.js'
import leads from '../features/leads/leadsSlice.js'
import activities from '../features/activities/activitiesSlice.js'
import notifications from '../features/notifications/notificationsSlice.js'

export default configureStore({
  reducer: { auth, leads, activities, notifications }
})
