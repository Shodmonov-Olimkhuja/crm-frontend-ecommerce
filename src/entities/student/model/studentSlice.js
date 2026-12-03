import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import {
    createStudent,
    deleteStudent,
    getStudentById,
    getStudents,
    updateStudent,
} from "../api/studentApi";


// ================================
// GET ALL STUDENTS
// ================================

export const fetchStudents = createAsyncThunk(
    "students/fetchStudents",
    async (_, thunkAPI) => {
        try {
            return await getStudents();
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

export const fetchStudentById = createAsyncThunk(
    "students/fetchStudentById",
    async (id, thunkAPI) => {
        try {
            return await getStudentById(id);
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

export const addStudent = createAsyncThunk(
    "students/addStudent",
    async (student, thunkAPI) => {
        try {
            return await createStudent(student);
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

export const editStudent = createAsyncThunk(
    "students/editStudent",
    async ({ id, student }, thunkAPI) => {
        try {
            return await updateStudent(id, student);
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

export const removeStudent = createAsyncThunk(
    "students/removeStudent",
    async (id, thunkAPI) => {
        try {
            await deleteStudent(id);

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
    students: [],
    selectedStudent: null,

    loading: false,
    error: null,
};


// ================================
// SLICE
// ================================

const studentSlice = createSlice({
    name: "students",

    initialState,

    reducers: {
        clearSelectedStudent: (state) => {
            state.selectedStudent = null;
        },

        clearStudentError: (state) => {
            state.error = null;
        },
    },

    extraReducers: (builder) => {
        builder

            // ================================
            // FETCH STUDENTS
            // ================================

            .addCase(fetchStudents.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchStudents.fulfilled, (state, action) => {
                state.loading = false;
                state.students = action.payload;
            })

            .addCase(fetchStudents.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })


            // ================================
            // FETCH STUDENT BY ID
            // ================================

            .addCase(fetchStudentById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchStudentById.fulfilled, (state, action) => {
                console.log(action.payload);
                
                state.loading = false;
                state.selectedStudent = action.payload;
            })

            .addCase(fetchStudentById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })


            // ================================
            // ADD STUDENT
            // ================================

            .addCase(addStudent.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(addStudent.fulfilled, (state, action) => {
                state.loading = false;
                state.students.push(action.payload);
            })

            .addCase(addStudent.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })


            // ================================
            // EDIT STUDENT
            // ================================

            .addCase(editStudent.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(editStudent.fulfilled, (state, action) => {
                state.loading = false;

                const index = state.students.findIndex(
                    (student) => student.id === action.payload.id
                );

                if (index !== -1) {
                    state.students[index] = action.payload;
                }

                if (
                    state.selectedStudent?.id === action.payload.id
                ) {
                    state.selectedStudent = action.payload;
                }
            })

            .addCase(editStudent.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })


            // ================================
            // DELETE STUDENT
            // ================================

            .addCase(removeStudent.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(removeStudent.fulfilled, (state, action) => {
                state.loading = false;

                state.students = state.students.filter(
                    (student) => student.id !== action.payload
                );

                if (
                    state.selectedStudent?.id === action.payload
                ) {
                    state.selectedStudent = null;
                }
            })

            .addCase(removeStudent.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});


export const {
    clearSelectedStudent,
    clearStudentError,
} = studentSlice.actions;


export default studentSlice.reducer;