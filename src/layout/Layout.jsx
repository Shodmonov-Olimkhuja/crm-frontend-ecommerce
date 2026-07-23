import { useState } from "react";
import { Outlet, NavLink } from "react-router-dom";
import {
    AppBar,
    Box,
    CssBaseline,
    Drawer,
    GlobalStyles,
    IconButton,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Toolbar,
    Tooltip,
    Typography,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import PointOfSaleRoundedIcon from "@mui/icons-material/PointOfSaleRounded";
import WarehouseRoundedIcon from "@mui/icons-material/WarehouseRounded";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import Groups2RoundedIcon from "@mui/icons-material/Groups2Rounded";
import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";

const drawerWidth = 252;
const miniDrawerWidth = 84;

// ---------------------------------------------------------------------------
// Design tokens — "вечер в саду": глубокая зелень, бирюза (фирменный акцент,
// уже был в исходном макете) и тёплое золото фонаря как единственный сигнальный цвет.
// ---------------------------------------------------------------------------
const palette = {
    ink: "#052E27",
    teal: "#0FC2B4",
    tealDeep: "#098F84",
    gold: "#E8B75C",
    cream: "#FBF8F1",
    paper: "#FFFFFF",
    ash: "#5C6F69",
    charcoal: "#16231F",
};

const menu = [
    { title: "Главная", path: "/", icon: <DashboardRoundedIcon /> },
    { title: "Заказы", path: "/pointer", icon: <PointOfSaleRoundedIcon /> },
    { title: "Склад", path: "/warehouse", icon: <WarehouseRoundedIcon /> },
    { title: "Сотрудники", path: "/people", icon: <PeopleAltRoundedIcon /> },
    { title: "Персонал", path: "/groups", icon: <Groups2RoundedIcon /> },
    { title: "Финансы", path: "/accountBalanceWallet", icon: <AccountBalanceWalletRoundedIcon /> },
    { title: "Настройки", path: "/settings", icon: <SettingsRoundedIcon /> },
];

export default function Layout() {
    const [open, setOpen] = useState(true);
    const currentDrawerWidth = open ? drawerWidth : miniDrawerWidth;

    return (
        <Box sx={{ display: "flex", minHeight: "100vh", position: "relative", bgcolor: palette.ink, overflowX: "hidden" }}>
            <CssBaseline />

            <GlobalStyles
                styles={{
                    "@import":
                        "url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500&display=swap')",
                    "*": { scrollbarWidth: "thin", scrollbarColor: `${palette.tealDeep} transparent` },
                    "@keyframes lanternPulse": {
                        "0%, 100%": { opacity: 0.55, transform: "scale(1)" },
                        "50%": { opacity: 0.9, transform: "scale(1.08)" },
                    },
                    "@keyframes fadeInItem": {
                        from: { opacity: 0, transform: "translateX(-6px)" },
                        to: { opacity: 1, transform: "translateX(0)" },
                    },
                    "@media (prefers-reduced-motion: reduce)": {
                        "*": { animation: "none !important", transition: "none !important" },
                    },
                }}
            />

            {/* Декоративное фоновое свечение — не мешает контенту и скринридерам */}
            <Box
                aria-hidden
                sx={{
                    position: "fixed",
                    inset: 0,
                    pointerEvents: "none",
                    zIndex: 0,
                    background: `
            radial-gradient(560px 420px at 12% -8%, ${palette.gold}22, transparent 60%),
            radial-gradient(760px 560px at 98% 20%, ${palette.teal}26, transparent 55%),
            radial-gradient(900px 700px at 50% 120%, ${palette.tealDeep}22, transparent 60%)
          `,
                }}
            />

            {/* HEADER */}
            <AppBar
                position="fixed"
                elevation={0}
                sx={{
                    top: 16,
                    left: 16,
                    width: "calc(100% - 32px)",
                    background: "rgba(251, 248, 241, 0.8)",
                    backdropFilter: "blur(18px) saturate(160%)",
                    border: "1px solid rgba(255,255,255,0.6)",
                    boxShadow: "0 12px 40px rgba(5,46,39,0.18)",
                    color: palette.charcoal,
                    borderRadius: "20px",
                    zIndex: (theme) => theme.zIndex.drawer + 1,
                }}
            >
                <Toolbar sx={{ minHeight: "68px !important", display: "flex", justifyContent: "space-between", px: 2.5 }}>
                    {/* Левая часть: меню и лого */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <IconButton
                            aria-label={open ? "Свернуть меню" : "Развернуть меню"}
                            onClick={() => setOpen(!open)}
                            sx={{
                                bgcolor: `${palette.teal}1A`,
                                color: palette.tealDeep,
                                borderRadius: "14px",
                                width: 42,
                                height: 42,
                                transition: "all .25s ease",
                                "&:hover": { bgcolor: `${palette.teal}2E`, transform: "translateY(-1px)" },
                                "&:focus-visible": { outline: `2px solid ${palette.tealDeep}`, outlineOffset: 2 },
                            }}
                        >
                            <MenuIcon />
                        </IconButton>

                        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                            <Box sx={{ position: "relative", width: 42, height: 42, flexShrink: 0 }}>
                                <Box
                                    aria-hidden
                                    sx={{
                                        position: "absolute",
                                        inset: -6,
                                        borderRadius: "50%",
                                        background: `radial-gradient(circle, ${palette.gold}55, transparent 70%)`,
                                        animation: "lanternPulse 4.5s ease-in-out infinite",
                                    }}
                                />
                                <Box
                                    component="img"
                                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfrbCTgDqrml7TZw8N_MzdpipZ7S4irhVwFlpa-zIwCA&s=10"
                                    alt="Логотип Шоми Бустон"
                                    sx={{
                                        position: "relative",
                                        width: 42,
                                        height: 42,
                                        borderRadius: "50%",
                                        objectFit: "cover",
                                        border: `2px solid ${palette.paper}`,
                                        boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                                    }}
                                />
                            </Box>

                            <Typography
                                sx={{
                                    fontFamily: "'Fraunces', serif",
                                    fontWeight: 600,
                                    fontSize: "1.2rem",
                                    letterSpacing: "0.01em",
                                    color: palette.charcoal,
                                    lineHeight: 1.15,
                                }}
                            >
                                Шоми Бустон
                                <Box
                                    component="span"
                                    sx={{
                                        display: "block",
                                        fontFamily: "'Inter', sans-serif",
                                        fontWeight: 500,
                                        fontSize: "0.66rem",
                                        letterSpacing: "0.16em",
                                        color: palette.tealDeep,
                                        mt: "3px",
                                    }}
                                >
                                    ПАНЕЛЬ УПРАВЛЕНИЯ
                                </Box>
                            </Typography>
                        </Box>
                    </Box>

                    {/* Правая часть: профиль и тема */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <Box sx={{ textAlign: "right", display: { xs: "none", sm: "block" } }}>
                            <Typography sx={{ fontFamily: "'Inter'", fontWeight: 600, fontSize: "0.85rem", color: palette.charcoal }}>
                                Шодмонов Олимхуча
                            </Typography>
                            <Typography sx={{ fontFamily: "'IBM Plex Mono'", fontSize: "0.68rem", color: palette.ash }}>
                                khujacode@gmail.com
                            </Typography>
                        </Box>

                        <Box
                            sx={{
                                width: 40,
                                height: 40,
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontFamily: "'Fraunces'",
                                fontWeight: 600,
                                color: palette.paper,
                                background: `linear-gradient(145deg, ${palette.teal}, ${palette.tealDeep})`,
                                boxShadow: `0 6px 16px ${palette.teal}55`,
                                flexShrink: 0,
                            }}
                        >
                            Ш
                        </Box>

                        <Tooltip title="Тёмная тема">
                            <IconButton
                                sx={{
                                    color: palette.ash,
                                    "&:hover": { color: palette.tealDeep },
                                    "&:focus-visible": { outline: `2px solid ${palette.tealDeep}`, outlineOffset: 2 },
                                }}
                            >
                                <DarkModeRoundedIcon fontSize="small" />
                            </IconButton>
                        </Tooltip>
                    </Box>
                </Toolbar>
            </AppBar>

            {/* SIDEBAR */}
            <Drawer
                variant="permanent"
                sx={{
                    width: { xs: 0, md: currentDrawerWidth },
                    flexShrink: 0,
                    position: "relative",
                    zIndex: 1,
                    display: { xs: "none", md: "block" },
                    "& .MuiDrawer-paper": {
                        position: "fixed",
                        left: 16,
                        top: 100,
                        height: "calc(100vh - 120px)",
                        width: currentDrawerWidth,
                        overflowX: "hidden",
                        background: "rgba(251, 248, 241, 0.92)",
                        backdropFilter: "blur(14px)",
                        border: "1px solid rgba(255,255,255,0.6)",
                        borderRadius: "20px",
                        boxShadow: "0 16px 40px rgba(5,46,39,0.16)",
                        transition: "width .3s cubic-bezier(.4,0,.2,1)",
                        display: "flex",
                        flexDirection: "column",
                    },
                }}
            >
                <Box
                    sx={{
                        px: open ? 2.75 : 0,
                        pt: 3,
                        pb: 1,
                        textAlign: open ? "left" : "center",
                        opacity: open ? 1 : 0,
                        height: open ? "auto" : 0,
                        transition: "opacity .2s",
                    }}
                >
                    <Typography sx={{ fontFamily: "'Inter'", fontWeight: 700, fontSize: "0.66rem", letterSpacing: "0.18em", color: palette.ash }}>
                        МЕНЮ
                    </Typography>
                </Box>

                <List sx={{ mt: open ? 0.5 : 3, px: 1.25, flexGrow: 1 }}>
                    {menu.map((item, i) => (
                        <ListItemButton
                            key={item.path}
                            component={NavLink}
                            to={item.path}
                            end={item.path === "/"}
                            sx={{
                                minHeight: 48,
                                justifyContent: open ? "flex-start" : "center",
                                px: open ? 2 : 1.5,
                                mb: 0.75,
                                borderRadius: "14px",
                                position: "relative",
                                transition: "background-color .2s ease, box-shadow .2s ease",
                                animation: `fadeInItem .4s ease ${i * 0.04}s backwards`,
                                "&.active": {
                                    background: `linear-gradient(135deg, ${palette.teal}, ${palette.tealDeep})`,
                                    boxShadow: `0 8px 20px ${palette.teal}45`,
                                    "& .MuiListItemIcon-root": { color: palette.paper },
                                    "& .MuiTypography-root": { color: palette.paper, fontWeight: 600 },
                                },
                                "&:hover": { backgroundColor: `${palette.teal}14` },
                                "&:focus-visible": { outline: `2px solid ${palette.tealDeep}`, outlineOffset: 2 },
                            }}
                        >
                            <ListItemIcon sx={{ color: palette.ash, minWidth: open ? 40 : "auto", justifyContent: "center" }}>
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText
                                primary={item.title}
                                primaryTypographyProps={{ fontFamily: "'Inter'", fontSize: "0.88rem" }}
                                sx={{ opacity: open ? 1 : 0, transition: "opacity .2s", ml: open ? 0.5 : 0, whiteSpace: "nowrap" }}
                            />
                        </ListItemButton>
                    ))}
                </List>

                <Box
                    sx={{
                        mx: 1.5,
                        mb: 2,
                        opacity: open ? 1 : 0,
                        height: open ? "auto" : 0,
                        overflow: "hidden",
                        transition: "opacity .2s",
                    }}
                >
                    <Box
                        sx={{
                            borderRadius: "14px",
                            p: 1.75,
                            background: `linear-gradient(135deg, ${palette.gold}22, transparent)`,
                            border: `1px solid ${palette.gold}40`,
                        }}
                    >
                        <Typography sx={{ fontFamily: "'Fraunces'", fontSize: "0.78rem", color: palette.charcoal, fontWeight: 600 }}>
                            Добрый вечер
                        </Typography>
                        <Typography sx={{ fontFamily: "'Inter'", fontSize: "0.72rem", color: palette.ash, mt: 0.25 }}>
                            Хорошей смены
                        </Typography>
                    </Box>
                </Box>
            </Drawer>

            {/* CONTENT */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    position: "relative",
                    zIndex: 1,
                    p: { xs: 2, md: 3 },
                    mt: "80px",
                    ml: { md: `10px` },
                    transition: "margin .3s cubic-bezier(.4,0,.2,1)",
                    minHeight: "calc(100vh - 116px)",
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                <Box
                    sx={{
                        // width: '50%',
                        flexGrow: 1,
                        background: palette.cream,
                        borderRadius: "24px",
                        p: { xs: 2.5, md: 4 },
                        boxShadow: "0 20px 60px rgba(5,46,39,0.12)",
                        border: "1px solid rgba(255,255,255,0.6)",
                    }}
                >
                    <Outlet />
                </Box>
            </Box>
        </Box>
    );
}