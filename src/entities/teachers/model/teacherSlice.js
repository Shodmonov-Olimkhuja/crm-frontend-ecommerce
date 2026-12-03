import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { createTeacher, deleteTeacher, getTeacherById, getTeachers, updateTeacher } from "../api/teacherApi";


// GET ALL GROUPS
export const fetchTeachers = createAsyncThunk(
    "teachers/fetchTeachers",
    async (_, thunkAPI) => {
        try {
            return await getTeachers();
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

export const fetchTeacherById = createAsyncThunk(
    "teachers/fetchTeacherById",
    async (id, thunkAPI) => {
        try {
            return await getTeacherById(id);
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

export const addTeacher = createAsyncThunk(
    "teacher/addTeacher",
    async (teacher, thunkAPI) => {
        try {
            return await createTeacher(teacher);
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

export const editTeacher = createAsyncThunk(
    "teacher/editTeacher",
    async ({ id, teacher }, thunkAPI) => {
        try {
            return await updateTeacher(id, teacher);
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

export const removeTeacher = createAsyncThunk(
    "teacher/removeTeacher",
    async (id, thunkAPI) => {
        try {
            await deleteTeacher(id);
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
    teachers: [],
    selectedTeacher: null,

    loading: false,
    error: null,
};


// ================================
// SLICE
// ================================

const teacherSlice = createSlice({
    name: "teachers",

    initialState,

    reducers: {
        clearSelectedTeacher: (state) => {
            state.selectedTeacher = null;
        },

        clearTeacherError: (state) => {
            state.error = null;
        },
    },

    extraReducers: (builder) => {
        builder

            // ================================
            // FETCH STUDENTS
            // ================================

            .addCase(fetchTeachers.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchTeachers.fulfilled, (state, action) => {
                state.loading = false;
                state.teachers = action.payload;
            })

            .addCase(fetchTeachers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })


            // ================================
            // FETCH STUDENT BY ID
            // ================================

            .addCase(fetchTeacherById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchTeacherById.fulfilled, (state, action) => {
                state.loading = false;
                state.selectedTeacher = action.payload;
            })

            .addCase(fetchTeacherById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })


            // ================================
            // ADD STUDENT
            // ================================

            .addCase(addTeacher.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(addTeacher.fulfilled, (state, action) => {
                state.loading = false;
                state.teachers.push(action.payload);
            })

            .addCase(addTeacher.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })


            // ================================
            // EDIT STUDENT
            // ================================

            .addCase(editTeacher.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(editTeacher.fulfilled, (state, action) => {
                state.loading = false;

                const index = state.teachers.findIndex(
                    (teacher) => teacher.id === action.payload.id
                );

                if (index !== -1) {
                    state.teachers[index] = action.payload;
                }

                if (
                    state.selectedTeacher?.id === action.payload.id
                ) {
                    state.selectedTeacher = action.payload;
                }
            })

            .addCase(editTeacher.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })


            // ================================
            // DELETE STUDENT
            // ================================

            .addCase(removeTeacher.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(removeTeacher.fulfilled, (state, action) => {
                state.loading = false;

                state.teachers = state.teachers.filter(
                    (teacher) => teacher.id !== action.payload
                );

                if (
                    state.selectedTeacher?.id === action.payload
                ) {
                    state.selectedTeacher = null;
                }
            })

            .addCase(removeTeacher.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});


export const {
    clearselectedTeacher,
    clearTeacherError,
} = teacherSlice.actions;


export default teacherSlice.reducer;