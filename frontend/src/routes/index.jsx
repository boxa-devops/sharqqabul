import { Routes, Route, Navigate } from "react-router-dom";
import { getRole, getToken, homeForRole } from "../lib/auth";

import AuthShell from "../layouts/AuthShell";
import AdminShell from "../layouts/AdminShell";
import CabinetShell from "../layouts/CabinetShell";

import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import VerifySMSPage from "../pages/VerifySMSPage";
import ForgetPasswordPage from "../pages/ForgetPasswordPage";
import ResetPasswordPage from "../pages/ResetPasswordPage";

import CabinetHome from "../pages/cabinet/CabinetHome";
import StudyInfoPage from "../pages/cabinet/StudyInfoPage";
import ApplicationReviewPage from "../pages/cabinet/ApplicationReviewPage";
import ContractPage from "../pages/cabinet/ContractPage";
import ProfilePage from "../pages/cabinet/ProfilePage";
import PassportPage from "../pages/PassportPage";

import AdminDashboard from "../pages/admin/AdminDashboard";
import ApplicationsList from "../pages/admin/ApplicationsList";
import UsersList from "../pages/admin/UsersList";
import ContractsList from "../pages/admin/ContractsList";
import StudyDirectionList from "../pages/admin/StudyDirectionList";
import StudyFormListNew from "../pages/admin/StudyFormListNew";
import StudyTypeList from "../pages/admin/StudyTypeList";
import StudyLanguageList from "../pages/admin/StudyLanguageList";
import EducationTypeListNew from "../pages/admin/EducationTypeListNew";
import RoleList from "../pages/admin/RoleList";

const RootRedirect = () => {
    if (!getToken()) return <Navigate to="/login" replace />;
    return <Navigate to={homeForRole(getRole())} replace />;
};

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<RootRedirect />} />

            <Route element={<AuthShell />}>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/verify-sms" element={<VerifySMSPage />} />
                <Route path="/forget-password" element={<ForgetPasswordPage />} />
                <Route path="/reset-password" element={<ResetPasswordPage />} />
            </Route>

            <Route path="/cabinet" element={<CabinetShell />}>
                <Route index element={<CabinetHome />} />
                <Route path="passport" element={<PassportPage />} />
                <Route path="study-info" element={<StudyInfoPage />} />
                <Route path="application" element={<ApplicationReviewPage />} />
                <Route path="contract" element={<ContractPage />} />
                <Route path="profile" element={<ProfilePage />} />
                <Route path="notifications" element={<div className="text-center text-gray-500 py-12">Tez orada</div>} />
            </Route>

            <Route path="/admin" element={<AdminShell />}>
                <Route index element={<AdminDashboard />} />
                <Route path="applications" element={<ApplicationsList />} />
                <Route path="users" element={<UsersList />} />
                <Route path="contracts" element={<ContractsList />} />
                <Route path="reference/education-type" element={<EducationTypeListNew />} />
                <Route path="reference/study-direction" element={<StudyDirectionList />} />
                <Route path="reference/study-form" element={<StudyFormListNew />} />
                <Route path="reference/study-type" element={<StudyTypeList />} />
                <Route path="reference/study-language" element={<StudyLanguageList />} />
                <Route path="reference/role" element={<RoleList />} />
                <Route path="settings" element={<div className="text-center text-gray-500 py-12">Phase 7</div>} />
            </Route>

            <Route path="/dashboard" element={<Navigate to="/admin" replace />} />
            <Route path="/passport" element={<Navigate to="/cabinet/passport" replace />} />
            <Route path="/create-application" element={<Navigate to="/cabinet/application" replace />} />
            <Route path="/education-type" element={<Navigate to="/admin/reference/education-type" replace />} />
            <Route path="/study-direction" element={<Navigate to="/admin/reference/study-direction" replace />} />
            <Route path="/list-application" element={<Navigate to="/admin/applications" replace />} />
            <Route path="/list-study-form" element={<Navigate to="/admin/reference/study-form" replace />} />
            <Route path="/profile" element={<Navigate to="/cabinet/profile" replace />} />

            <Route
                path="*"
                element={
                    <div className="min-h-screen flex flex-col items-center justify-center">
                        <h1 className="text-3xl font-semibold">404</h1>
                        <p className="text-gray-500 mt-2">Sahifa topilmadi</p>
                    </div>
                }
            />
        </Routes>
    );
}
