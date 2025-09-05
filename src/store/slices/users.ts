import { createSlice } from '@reduxjs/toolkit'
import { USERS } from '../../data/sample'
const slice = createSlice({ name:'users', initialState: { list: USERS }, reducers: {} })
export default slice.reducer
