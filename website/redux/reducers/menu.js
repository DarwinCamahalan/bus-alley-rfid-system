import { createSlice } from '@reduxjs/toolkit'

const menuSlice = createSlice({
  name: 'menu',
  initialState: { menuChoice: '1' },
  reducers: {
    SET_MENU_CHOICE(state, action) {
      state.menuChoice = action.payload
    },
  },
})

export const { SET_MENU_CHOICE } = menuSlice.actions
export default menuSlice.reducer
