import React from 'react'
import "../css/Dashboard.css";
import { Link } from 'react-router';

export default function Sidebar() {
     return (
          <div>

               {/* Sidebar */}
               <aside className="sidebar">
               
                    <h2 className="logo" style={{ color: "white" }}>Student<span>Hub</span></h2>

                    <nav>
                         <Link to="/dashboard">▦ Dashboard</Link>
                         <Link to="/students" > ♙ Students</Link>
                         <Link to="/courses">▤ Courses</Link>
                         <Link to="/attendence">▣ Attendance</Link>
                    </nav>


                    {/* <div className="logout">
                         <Link to="/login">⇥ Logout</Link>
                    </div> */}

               </aside>
          </div>
     )
}
