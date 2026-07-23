import { lazy } from "react";


export const Login = lazy (() => import ("../pages/auth/login/Login"))
export const Dashboard = lazy(() => import ("../pages/dashboard/Dashboard"))
export const AccountBalanceWallet = lazy(() => import ("../pages/accountBalanceWallet/AccountBalanceWallet"))
export const Groups = lazy(() => import ("../pages/groups/Groups"))
export const People = lazy (() => import ("../pages/people/People"))
export const Pointer = lazy(() => import ("../pages/pointer/Pointer"))
export const Settings = lazy (() => import ("../pages/settings/Settings"))
export const Warehouse = lazy (() => import ("../pages/warehouse/Warehouse"))