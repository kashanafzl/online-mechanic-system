import React from "react";
import Main from "./Main";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import CreateAccount from "./Components/CreateAccount-to-user/CreateAccount";
import Verification from "./Components/Verification/Verification";
import Login from "./Components/Login/Login";
import About from "./Components/Aboutus/About";
import Reset from "./Components/LandingPage/reset/Reset";
import Blog from "./Components/Blog/Blog";
import Layout from "./Components/layout/dashboard/Layout";
import Dashboard from "./Components/layout/dashboard/Dashboard";
import Mycase from "./Components/layout/Mycase/Mycase";
import Home from "./Components/LandingPage/Home";
import Applycase from "./Components/Applytocase/Applycase";
import Lawyerdashboard from "./Components/Lawyerdashboard/Lawyerdashboard";
import LawyerLayout from "./Components/layout/Lawyerlayout/Lawyerlayout";
import Myprofile from "./Components/layout/MyProfile/Myprofile";
import Lawyerforgotpasswords from "./Components/Lawyer/Lawyerfotgot/Lawyerforgotpassword";
import ForgotPassword from "./Components/LandingPage/Forgotpassword/Forgotpassword";
import Lawyerpayment from "./Components/LawyerPayment/Lawyerpayment";
import LawyerCaseRecord from "./Components/Lawyer/Lawyercaserecord/Lawyercase";
import Lawyerprofilemy from "./Components/Lawyer/Lawyerprofilemy/Lawyerprofile";
import SeeMechanic from "./Components/layout/Lawyerlayout/Lawyercatergories/Seelawyer";
import AdminAddMechanic from "./Components/AdminAddMechanic/AdminAddMechanic";
import SingleMechanic from './Components/AdminAddMechanic/SingleMechanic';
import DeleteMechanic from './Components/AdminAddMechanic/DeleteMechanic';
import AllMechanics from "./Components/layout/Lawyerlayout/Lawyercatergories/Seelawyer";
import UpdateMechanic from './Components/AdminAddMechanic/UpdateMechanic';
import Topmechinal from "./Components/layout/Topmechinal/Topmechinal";
import Contactus from "./Components/Contactusadmin/Contactus";





export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/main" element={<Main />} />
        <Route path="/createaccount" element={<CreateAccount />} />
        <Route path="/login" element={<Login />} />
        <Route path="/reset-password/:token" element={<Reset />} />
        <Route path="/forgotpassword" element={<ForgotPassword />} />
        <Route path="/verification" element={<Verification />} />
        <Route path="/aboutus" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/applycase" element={<Applycase />} />

        {/* lawyer routes */}
        <Route path="/lawyerdashboard" element={<Lawyerdashboard />} />
        <Route path="/Lawyerforgotpasswords" element={<Lawyerforgotpasswords />} />

        {/* Dashboard Routes */}
        <Route path="/dashboard" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="mycase" element={<Mycase />} />
          <Route path="myprofile" element={<Myprofile />} />
          <Route path="seemechinal" element={<SeeMechanic />} />
          <Route path="topmechinal" element={<Topmechinal />} />
          <Route path="contactusadmin" element={<Contactus />} />
        </Route>

        {/* Admin Add Mechanic */}
        <Route path="/admin/addmechanic" element={<AdminAddMechanic />} />
        <Route path="mechanicprofile/:id" element={<SingleMechanic />} />
        <Route path="/dashboard/update-mechanic/:id" element={<UpdateMechanic />} />
        <Route path="delete-mechanic" element={<DeleteMechanic />} />

        {/* Admin Dashboard */}
        <Route path="/admindashboard" element={<LawyerLayout />}>
          <Route index element={<Lawyerdashboard />} />
          <Route path="lawyerpayment" element={<Lawyerpayment />} />
          <Route path="mechinalcase" element={<LawyerCaseRecord />} />
          <Route path="addmechanic" element={<AdminAddMechanic />} />          
          <Route path="Lawyerprofilem" element={<Lawyerprofilemy />} />
          <Route path="allmechanics" element={<AllMechanics />} />
        </Route>
      </Routes>
    </Router>
  );
}
