import { configureStore } from "@reduxjs/toolkit"
import studentReducer from "../../entities/student/model/studentSlice"
import groupReducer from "../../entities/group/model/groupSlice"
import courseReducer from "../../entities/course/model/courseSlice"
import teacherReducer from "../../entities/teachers/model/teacherSlice"
import authReducer from "../../features/auth/model/authSlise"
import productReducer from "../../entities/market/model/marketSlise"

export const store = configureStore({
    reducer: {
        students: studentReducer,
        groups: groupReducer,
        courses: courseReducer,
        teachers: teacherReducer,
        auth: authReducer,
        products: productReducer
    }
})