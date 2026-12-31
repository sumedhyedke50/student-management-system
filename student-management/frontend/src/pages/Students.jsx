
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import "../css/Students.css";
import axios from "axios";
import { toast } from "react-toastify";
import Sidebar from "./Sidebar";

function Students() {

     const [searchName, setSearchName] = useState();
     const [isClick, setIsClick] = useState();
     const [oneStudent, setOneStudent] = useState();
     const [allStudents, setAllStudents] = useState([]);

     useEffect((e) => {
          axios.get("http://localhost:8080/api/students/five")
               .then((response) => {
                    setAllStudents(response.data);

               })
               .catch((error) => {

               });
     }, [])

     const nav = useNavigate();

     const handleSearch = (e) => {
          e.preventDefault(); // Prevents the page from reloading when clicking Search
          axios.get("http://localhost:8080/api/students/search/" + searchName)
               .then((e) => {
                    setOneStudent(e.data);
                    setIsClick(true);
               })
               .catch((e) => {
                    toast.error("student not found...  ")
               })
     };

     const deletestudent = (studentId) => {
          const isConfirmed = window.confirm("Are you sure you want to delete this?")
          if (isConfirmed === true) {
               axios.delete("http://localhost:8080/api/students/" + studentId)
                    .then((response) => {
                         toast.success("student deleted ...")
                    }).catch((error) => {
                         toast.error("student not deleted.. ")
                    })
          }
     }



     return (

          <div className="dashboard">

               {/* Sidebar - Same as Dashboard */}

               <Sidebar></Sidebar>

               {/* Main Content */}

               <main className="main-content">

                    {/* Header */}

                    <header className="header">

                         <div>
                              <h2>Student Management</h2>
                              <p>Manage all registered students</p>
                         </div>

                         <div className="admin">
                              <div className="admin-icon">A</div>
                              <span>Admin</span>
                         </div>

                    </header>


                    {/* Content */}

                    <section className="student-content">

                         {/* Page Heading */}

                         <div className="student-page-heading">

                              <div>
                                   <h3>All Students</h3>
                                   <p>View and manage student records</p>
                              </div>

                              {/* Add Student Button */}
                              <button onClick={() => { nav("/addstudent") }} className="add-student-btn">+ Add New Student</button>

                         </div>

                         {/* Search Section */}

                         <div className="student-search-section">

                              <form >

                                   <input
                                        type="text"
                                        placeholder="Search Student by ID, name, email or course..."
                                        value={searchName}
                                        onChange={(e) => setSearchName(e.target.value)} />

                                   <button type="submit" onClick={handleSearch}>
                                        Search
                                   </button>

                              </form>

                         </div>


                         {/* Student Table */}

                         <div className="student-table-card">

                              <div className="student-table-heading">
                                   <h3>Student Records</h3>
                              </div>

                              <div className="student-table-wrapper">

                                   <table>
                                        <thead>
                                             <tr>
                                                  <th>ID</th>
                                                  <th>FirstName</th>
                                                  <th>LastName</th>
                                                  <th>Email</th>
                                                  <th>MobileNo</th>
                                                  <th>Gender</th>
                                                  <th>Course</th>
                                                  <th>Fees</th>
                                                  <th>Address</th>
                                                  <th>Status</th>
                                                  <th>Action</th>
                                             </tr>
                                        </thead>

                                        <tbody>
                                             {
                                                  isClick ? oneStudent.map((student) => (
                                                       <tr key={student.studentId}>
                                                            <td>{student.studentId}</td>
                                                            <td>{student.firstName}</td>
                                                            <td>{student.lastName}</td>
                                                            <td>{student.email}</td>
                                                            <td>{student.contactNo}</td>
                                                            <td>{student.gender}</td>
                                                            <td>{student.course}</td>
                                                            <td>{student.fees}</td>
                                                            <td>{student.address}</td>
                                                            <td>Active</td>
                                                            <td>
                                                                 <button className="btn">Edit</button>
                                                                 <button className="btn" onClick={(e) => {
                                                                      deletestudent(student.studentId);
                                                                 }}>Delete</button>
                                                            </td>
                                                       </tr>
                                                  )) : allStudents.map((student) => (
                                                       <tr key={student.studentId}>
                                                            <td>{student.studentId}</td>
                                                            <td>{student.firstName}</td>
                                                            <td>{student.lastName}</td>
                                                            <td>{student.email}</td>
                                                            <td>{student.contactNo}</td>
                                                            <td>{student.gender}</td>
                                                            <td>{student.course}</td>
                                                            <td>{student.fees}</td>
                                                            <td>{student.address}</td>
                                                            <td>Active</td>
                                                            <td>
                                                                 <button className="btn">Edit</button>
                                                                 <button className="btn" onClick={(e) => {
                                                                      deletestudent(student.studentId);
                                                                 }}>Delete</button>
                                                            </td>
                                                       </tr>
                                                  ))
                                             }

                                        </tbody>
                                   </table>
                              </div>

                         </div>

                    </section>

               </main>


          </div>
     );
}

export default Students;
