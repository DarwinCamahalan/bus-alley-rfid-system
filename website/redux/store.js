import { configureStore } from '@reduxjs/toolkit'
import menuSlice from './reducers/menu'

export default configureStore({
  reducer: { menu: menuSlice },
})
