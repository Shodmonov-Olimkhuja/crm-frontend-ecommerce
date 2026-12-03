import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { createGroup, deleteGroup, getGroupById, getGroups, updateGroup } from "../api/groupApi";


// GET ALL GROUPS
export const fetchGroups = createAsyncThunk(
    "groups/fetchGroups",
    async (_, thunkAPI) => {
        try {
            return await getGroups();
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

export const fetchGroupById = createAsyncThunk(
    "groups/fetchGroupById",
    async (id, thunkAPI) => {
        try {
            return await getGroupById(id);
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

export const addGroup = createAsyncThunk(
    "groups/addGroup",
    async (group, thunkAPI) => {
        try {
            return await createGroup(group);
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

export const editGroup = createAsyncThunk(
    "groups/editGroup",
    async ({ id, group }, thunkAPI) => {
        try {
            return await updateGroup(id, group);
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

export const removeGroup = createAsyncThunk(
    "groups/removeGroup",
    async (id, thunkAPI) => {
        try {
            await deleteGroup(id);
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
    groups: [],
    selectedGroup: null,

    loading: false,
    error: null,
};


// ================================
// SLICE
// ================================

const groupSlice = createSlice({
    name: "groups",

    initialState,

    reducers: {
        clearSelectedGroup: (state) => {
            state.selectedGroup = null;
        },

        clearGroupError: (state) => {
            state.error = null;
        },
    },

    extraReducers: (builder) => {
        builder

            // ================================
            // FETCH STUDENTS
            // ================================

            .addCase(fetchGroups.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchGroups.fulfilled, (state, action) => {
                state.loading = false;
                state.groups = action.payload;
            })

            .addCase(fetchGroups.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })


            // ================================
            // FETCH STUDENT BY ID
            // ================================

            .addCase(fetchGroupById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchGroupById.fulfilled, (state, action) => {
                state.loading = false;
                state.selectedGroup = action.payload;
            })

            .addCase(fetchGroupById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })


            // ================================
            // ADD STUDENT
            // ================================

            .addCase(addGroup.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(addGroup.fulfilled, (state, action) => {
                state.loading = false;
                state.groups.push(action.payload);
            })

            .addCase(addGroup.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })


            // ================================
            // EDIT STUDENT
            // ================================

            .addCase(editGroup.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(editGroup.fulfilled, (state, action) => {
                state.loading = false;

                const index = state.groups.findIndex(
                    (group) => group.id === action.payload.id
                );

                if (index !== -1) {
                    state.groups[index] = action.payload;
                }

                if (
                    state.selectedGroup?.id === action.payload.id
                ) {
                    state.selectedGroup = action.payload;
                }
            })

            .addCase(editGroup.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })


            // ================================
            // DELETE STUDENT
            // ================================

            .addCase(removeGroup.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(removeGroup.fulfilled, (state, action) => {
                state.loading = false;

                state.groups = state.groups.filter(
                    (group) => group.id !== action.payload
                );

                if (
                    state.selectedGroup?.id === action.payload
                ) {
                    state.selectedGroup = null;
                }
            })

            .addCase(removeGroup.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});


export const {
    clearSelectedGroup,
    clearGroupError,
} = groupSlice.actions;


export default groupSlice.reducer;