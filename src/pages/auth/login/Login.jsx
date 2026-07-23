import { useState } from "react";
import {
    Box,
    Button,
    Checkbox,
    FormControlLabel,
    IconButton,
    InputAdornment,
    TextField,
    Typography,
    Paper,
} from "@mui/material";

import {
    EmailOutlined,
    LockOutlined,
    Visibility,
    VisibilityOff,
    Restaurant,
    LoginOutlined,
} from "@mui/icons-material";


export default function Login() {

    const [showPassword, setShowPassword] = useState(false);

    const [form, setForm] = useState({
        email: "",
        password: "",
    });


    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };


    const handleSubmit = (e) => {
        e.preventDefault();

        console.log(form);

        // здесь будет API login
    };


    return (

        <Box
            className="
                min-h-screen 
                flex 
                items-center 
                justify-center
                relative
                overflow-hidden
                px-4
            "
           
        >


            {/* background blur */}

            <Box
                className="
                    absolute
                    w-96
                    h-96
                    rounded-[100%]
                    blur-3xl
                    -top-40
                    -left-40
                "
            />

            <Box
                className="
                    absolute
                    w-96
                    h-96
                    rounded-full
                    bg-orange-400/10
                    blur-3xl
                    -bottom-40
                    -right-40
                "
            />



            <Paper

                elevation={0}

                className="
                    w-full
                    max-w-md
                    p-10
                    rounded-3xl
                    z-10
                "

                sx={{
                    background:
                        "white",

                    backdropFilter:
                        "blur(20px)",

                    border:
                        "1px solid rgba(255,255,255,.12)",

                    boxShadow:
                        "0 25px 80px rgba(0,0,0,.4)",
                }}

            >


                {/* Logo */}

                <Box
                    className="
                        flex
                        flex-col
                        items-center
                        mb-8
                    "
                >

                    <img className="w-[100px]" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEML726Oj_p4D3ENmzWnxaX8TxlwUHecpSmoHbvp6Rgw&s=10" alt="" />



                    <Typography
                        variant="h4"
                        className="
                            font-bold
                        "
                    >
                        Restaurant ERP
                    </Typography>


                    <Typography
                        className="
                            text-slate-400
                            text-center
                            mt-2
                        "
                    >
                        Управляйте рестораном
                        <br />
                        из одного места
                    </Typography>


                </Box>





                <form
                    onSubmit={handleSubmit}
                    className="
                        flex
                        flex-col
                        gap-5
                    "
                >


                    <TextField

                        name="email"

                        value={form.email}

                        onChange={handleChange}

                        label="Email"

                        fullWidth

                        variant="outlined"


                        InputProps={{
                            startAdornment:

                                <InputAdornment position="start">

                                    <EmailOutlined
                                        sx={{
                                            color: "#94a3b8"
                                        }}
                                    />

                                </InputAdornment>
                        }}


                        sx={{

                            "& .MuiInputLabel-root":
                            {
                                color: "#94a3b8"
                            },


                            "& .MuiOutlinedInput-root":
                            {

                                color: "",

                                "& fieldset":
                                {
                                    borderColor:
                                        "gray"
                                },


                                "&:hover fieldset":
                                {
                                    borderColor:
                                        "#f97316"
                                },

                            }

                        }}

                    />




                    <TextField

                        name="password"

                        value={form.password}

                        onChange={handleChange}

                        label="Пароль"

                        type={
                            showPassword
                                ?
                                "text"
                                :
                                "password"
                        }


                        fullWidth


                        InputProps={{

                            startAdornment:

                                <InputAdornment position="start">

                                    <LockOutlined
                                        sx={{
                                            color: "#94a3b8"
                                        }}
                                    />

                                </InputAdornment>,


                            endAdornment:

                                <InputAdornment position="end">

                                    <IconButton
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                    >

                                        {
                                            showPassword
                                                ?
                                                <VisibilityOff
                                                    sx={{
                                                        color: "#94a3b8"
                                                    }}
                                                />
                                                :
                                                <Visibility
                                                    sx={{
                                                        color: "#94a3b8"
                                                    }}
                                                />

                                        }


                                    </IconButton>


                                </InputAdornment>

                        }}



                        sx={{

                            "& .MuiInputLabel-root":
                            {
                                color: "#94a3b8"
                            },


                            "& .MuiOutlinedInput-root":
                            {

                                color: "#fff",

                                "& fieldset":
                                {
                                    borderColor:
                                        "gray"
                                },


                                "&:hover fieldset":
                                {
                                    borderColor:
                                        "#f97316"
                                },

                            }

                        }}

                    />




                    <Box
                        className="
                            flex
                            justify-between
                            items-center
                        "
                    >

                        <FormControlLabel

                            control={
                                <Checkbox
                                    sx={{
                                        color: "#94a3b8"
                                    }}
                                />
                            }


                            label={
                                <span
                                    className="
                                    text-slate-300
                                    text-sm
                                "
                                >
                                    Запомнить меня
                                </span>
                            }

                        />


                        <button
                            type="button"

                            className="
                                text-orange-400
                                text-sm
                                hover:text-orange-300
                            "
                        >
                            Забыли пароль?
                        </button>


                    </Box>





                    <Button

                        type="submit"

                        variant="contained"

                        size="large"


                        startIcon={
                            <LoginOutlined />
                        }


                        className="
                            h-14
                            rounded-xl
                            font-semibold
                        "


                        sx={{

                            background:
                                "#f97316",


                            "&:hover":
                            {
                                background:
                                    "#ea580c"
                            }

                        }}

                    >

                        Войти в систему

                    </Button>



                </form>




                <Typography

                    className="
                        text-center
                        text-slate-500
                        text-sm
                        mt-8
                    "

                >

                    © 2026 Restaurant ERP · v1.0.0

                </Typography>



            </Paper>


        </Box>

    );
}