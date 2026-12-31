
import React, { useEffect, useState } from "react";
import "../css/Dashboard.css";
import axios from "axios";
import { toast } from "react-toastify";
import StudentRecord from "./StudentRecord";
import Sidebar from "./Sidebar";

function Dashboard() {
     const [allStudents, setAllStudents] = useState([]);

     useEffect((e) => {
          axios.get("http://localhost:8080/api/students/")
               .then((response) => {
                    setAllStudents(response.data);

               })
               .catch((error) => {
                    toast.error("cant load the students...")
               });
     }, [])



     return (
          <div className="dashboard">

               <Sidebar></Sidebar>

               {/* Main Content */}
               <main className="main-content">

                    {/* Header */}
                    <header className="header">
                         <div>
                              <h2>Dashboard</h2>
                              <p>Welcome back, Admin!</p>
                         </div>

                         <div className="admin">
                              <div className="admin-icon">A</div>
                              <span>Admin</span>
                         </div>
                    </header>

                    {/* Dashboard Body */}
                    <section className="content">

                         <h3>Overview</h3>
                         <p className="subtitle">Here's your student management summary.</p>

                         {/* Information Cards */}
                         <div className="stats-container">

                              <div className="stat-box">
                                   <div className="stat-icon blue">♙</div>
                                   <div>
                                        <p>Total Students</p>
                                        <h2>{allStudents.length}</h2>
                                   </div>
                              </div>

                              <div className="stat-box">
                                   <div className="stat-icon green">▤</div>
                                   <div>
                                        <p>Total Courses</p>
                                        <h2>4</h2>
                                   </div>
                              </div>

                              <div className="stat-box">
                                   <div className="stat-icon orange">✓</div>
                                   <div>
                                        <p>Active Students</p>
                                        <h2>{allStudents.length}</h2>
                                   </div>
                              </div>

                              <div className="stat-box">
                                   <div className="stat-icon red">✕</div>
                                   <div>
                                        <p>Inactive Students</p>
                                        <h2>0</h2>
                                   </div>
                              </div>

                         </div>

                         <StudentRecord></StudentRecord>


                    </section>

               </main>

          </div>
     );
}

export default Dashboard;
