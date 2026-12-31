import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router';
import Sidebar from './Sidebar';
import { toast } from 'react-toastify';

export default function AddCourse() {
     const navigate = useNavigate();

     const [course, setCourse] = useState({
          courseName: "",
          fees: "",
          description: ""
     });

     // Handle all input changes
     const handleChange = (e) => {
          setCourse({
               ...course,
               [e.target.name]: e.target.value
          });

     };

     const clearHandlar = (e) => {
          setCourse({
               ...course,
               [e.target.value]: ""
          });

     };

     // Handle form submission
     const handleSubmit = (e) => {
          e.preventDefault();
          axios.post("http://localhost:8080/api/courses/create",course)
               .then((response) => {
                    console.log(response.data);
                    toast.success("course added...");

               })
               .catch((error) => {
                    toast.error("course can't added...");
               });  
     };

     return (

          <div className="dashboard-container">

               {/* Sidebar */}

               <Sidebar></Sidebar>

               {/* Main Content */}

               <main className="main-content">

                    <header className="header">

                         <h3>Add New Course</h3>

                         <div className="admin">
                              <span className="admin-icon">A</span>
                              <span>Admin</span>
                         </div>

                    </header>

                    <div className="add-student-content">
                         <form onSubmit={handleSubmit}
                              className="student-form">

                              {/* First Name */}

                              <div className="form-group">
                                   <label>Course Name</label>

                                   <input
                                        type="text"
                                        name="courseName"
                                        placeholder="Enter Course name"
                                        value={course.courseName}
                                        onChange={handleChange}
                                        required
                                   />
                              </div>


                              {/* Fees */}

                              <div className="form-group">
                                   <label>Course Fees</label>

                                   <input
                                        type="number"
                                        name="fees"
                                        placeholder="Enter course fees"
                                        value={course.fees}
                                        onChange={handleChange}
                                        min="0"
                                        step="0.01"
                                        required
                                   />
                              </div>

                              {/* Address */}

                              <div className="form-group">
                                   <label>Description</label>

                                   <textarea
                                        name="description"
                                        placeholder="Enter course description"
                                        value={course.description}
                                        onChange={handleChange}
                                        required
                                   />
                              </div>

                              {/* Buttons */}

                              <div className="form-buttons">

                                   <button
                                        type="button"
                                        className="cancel-btn"
                                        onClick={() => navigate("/courses")}
                                   >
                                        Cancel
                                   </button>

                                   <button type="submit" className="save-btn" onClick={clearHandlar}>
                                        Save Course
                                   </button>

                              </div>

                         </form>

                    </div>

               </main>

          </div>

     );

}
