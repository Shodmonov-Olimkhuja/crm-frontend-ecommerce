import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { createCourse, deleteCourse, getCourseById, getCourses, updateCourse } from "../api/courseApi";


// GET ALL GROUPS
export const fetchCourses = createAsyncThunk(
    "courses/fetchCourses",
    async (_, thunkAPI) => {
        try {
            return await getCourses();
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                "Ошибка загрузки студентов!"
            );
        }
    }
); 


// ================================
// GET STUDENT BY ID
// ================================

export const fetchCourseById = createAsyncThunk(
    "courses/fetchCourseById",
    async (id, thunkAPI) => {
        try {
            return await getCourseById(id);
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                "Ошибка загрузки студента!"
            );
        }
    }
);


// ================================
// CREATE STUDENT
// ================================

export const addCourse = createAsyncThunk(
    "courses/addCourse",
    async (course, thunkAPI) => {
        try {
            return await createCourse(course);
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                "Ошибка создания студента!"
            );
        }
    }
);


// ================================
// UPDATE STUDENT
// ================================

export const editCourse = createAsyncThunk(
    "courses/editCourse",
    async ({ id, course }, thunkAPI) => {
        try {
            return await updateCourse(id, course);
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                "Ошибка обновления студента!"
            );
        }
    }
);


// ================================
// DELETE STUDENT
// ================================

export const removeCourse = createAsyncThunk(
    "courses/removeCourse",
    async (id, thunkAPI) => {
        try {
            await deleteCourse(id);
            return id;
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                "Ошибка удаления студента!"
            );
        }
    }
);


// ================================
// INITIAL STATE
// ================================

const initialState = {
    courses: [],
    selectedCourse: null,

    loading: false,
    error: null,
};


// ================================
// SLICE
// ================================

const courseSlice = createSlice({
    name: "courses",

    initialState,

    reducers: {
        clearSelectedCourse: (state) => {
            state.selectedCourse = null;
        },

        clearCourseError: (state) => {
            state.error = null;
        },
    },

    extraReducers: (builder) => {
        builder

            // ================================
            // FETCH STUDENTS
            // ================================

            .addCase(fetchCourses.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchCourses.fulfilled, (state, action) => {
                state.loading = false;
                state.courses = action.payload;
            })

            .addCase(fetchCourses.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })


            // ================================
            // FETCH STUDENT BY ID
            // ================================

            .addCase(fetchCourseById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchCourseById.fulfilled, (state, action) => {
                state.loading = false;
                state.selectedCourse = action.payload;
            })

            .addCase(fetchCourseById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })


            // ================================
            // ADD STUDENT
            // ================================

            .addCase(addCourse.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(addCourse.fulfilled, (state, action) => {
                state.loading = false;
                state.courses.push(action.payload);
            })

            .addCase(addCourse.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })


            // ================================
            // EDIT STUDENT
            // ================================

            .addCase(editCourse.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(editCourse.fulfilled, (state, action) => {
                state.loading = false;

                const index = state.courses.findIndex(
                    (course) => course.id === action.payload.id
                );

                if (index !== -1) {
                    state.courses[index] = action.payload;
                }

                if (
                    state.selectedCourse?.id === action.payload.id
                ) {
                    state.selectedCourse = action.payload;
                }
            })

            .addCase(editCourse.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })


            // ================================
            // DELETE STUDENT
            // ================================

            .addCase(removeCourse.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(removeCourse.fulfilled, (state, action) => {
                state.loading = false;

                state.courses = state.courses.filter(
                    (course) => course.id !== action.payload
                );

                if (
                    state.selectedCourse?.id === action.payload
                ) {
                    state.selectedCourse = null;
                }
            })

            .addCase(removeCourse.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});


export const {
    clearSelectedCourse,
    clearCourseError,
} = courseSlice.actions;


export default courseSlice.reducer;