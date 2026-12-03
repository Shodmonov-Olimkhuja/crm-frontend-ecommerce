import { BrowserRouter, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import ProtectedRoute from "./ProtectedRoute";
import ErrorPage from "../../pages/error/ErrorPage";

// Global Pages
const LoginPage = lazy(() => import("../../pages/login/Login"));
const RegisterPage = lazy(() => import("../../pages/register/Register"))
// Admin Pages
const AdminLayout = lazy(() => import("../../widgets/layouts/adminLayout/adminLayout"));
const AdminDashboardPage = lazy(() => import("../../pages/adminPages/dashboard/AdminDashboard"));
const AdminStudentsPage = lazy(() => import("../../pages/adminPages/students/AdminStudents"));
const AdminStudentProfile = lazy(() => import("../../pages/adminPages/studentProfile/AdminStudentProfile"));
const AdminMarketPage = lazy(() => import("../../pages/adminPages/market/AdminMarket"))
const AdminMentorsPage = lazy(() => import("../../pages/adminPages/mentors/AdminMentors"))
// Mentor Pages
// const MentorLayout = lazy (() => import ("../../widgets/layouts/mentorLayout/mentorLayout")) // TODO: кабинет ментора
// Student Pages
const StudentLayout = lazy(() => import("../../widgets/layouts/studentLayout/studentLayout"))
const StudentProfilePage = lazy(() => import("../../pages/studentPages/profile/StudentProfile"))
const StudentCoursePage = lazy(() => import("../../pages/studentPages/course/StudentCourse"))
const StudentGroupPage = lazy(() => import("../../pages/studentPages/group/StudentGroup"))
const StudentMarketPage = lazy(() => import("../../pages/studentPages/market/StudentMarket"))

export default function AppRouter() {

    return (
        <BrowserRouter>
            <Suspense fallback={<div>Loading...</div>}>
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />

                    {/* ADMIN */}
                    <Route element={<ProtectedRoute roles={["admin"]} />} >
                        <Route element={<AdminLayout />} >
                            <Route path="/" element={<AdminDashboardPage />} />
                            <Route path="/students" element={<AdminStudentsPage />} />
                            <Route path="/student-profile/:id" element={<AdminStudentProfile />} />
                            <Route path="/market" element={<AdminMarketPage />} />
                            <Route path="/mentors" element={<AdminMentorsPage />} />
                        </Route>
                    </Route>

                    {/* MENTOR */}
                    {/* <Route element={ <ProtectedRoute roles={["mentor"]} /> } >
                         <Route element={<MentorLayout />} >
                            <Route path="/mentor" element={<DashboardPage />} />
                            <Route path="/students" element={<StudentsPage />} />
                            <Route path="/student-profile/:id" element={<StudentProfilePage />} />
                        </Route>
                    </Route> */}
                    
                    {/* STUDENT */}
                    <Route element={<ProtectedRoute roles={["student"]} />} >
                        <Route element={<StudentLayout />} >
                            <Route path="/student-profile" element={<StudentProfilePage />} />
                            <Route path="/student-course" element={<StudentCoursePage />} />
                            <Route path="/student-group" element={<StudentGroupPage />} />
                            <Route path="/student-market" element={<StudentMarketPage />} />
                        </Route>
                    </Route>

                    {/* ACCESS DENIED / NOT FOUND */}
                    <Route path="/403" element={<ErrorPage code="403" text="Доступ запрещён" />} />
                    <Route path="*" element={<ErrorPage code="404" text="Страница не найдена" />} />
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
}