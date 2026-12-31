
import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import "../css/AddStudent.css";
import axios from 'axios'
import { toast } from 'react-toastify';
import Sidebar from "./Sidebar";
function AddStudent() {

     const navigate = useNavigate();

     const [student, setStudent] = useState({
          firstName: "",
          lastName: "",
          email: "",
          contactNo: "",
          gender: "",
          course: "",
          fees: "",
          address: ""
     });

     // Handle all input changes
     const handleChange = (e) => {

          setStudent({
               ...student,
               [e.target.name]: e.target.value
          });

     };

     const clearHandlar = (e) => {

          setStudent({
               ...student,
               [e.target.value]: ""
          });

     };



     // Handle form submission
     const handleSubmit = (e) => {
          e.preventDefault();
          axios.post("http://localhost:8080/api/students/create", student)
               .then((response) => {
                    console.log("Saved student:", response.data);
                    toast.success("student saved...");

               })
               .catch((error) => {
                    console.error("Error saving student:", error.response?.data || error.message);
                    toast.error("student not saved...");

               });

          console.log("Student Details:", student);

     };

     return (

          <div className="dashboard-container">

               {/* Sidebar */}

               <Sidebar></Sidebar>

               {/* Main Content */}

               <main className="main-content">

                    <header className="header">

                         <h3>Add New Student</h3>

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
                                   <label>First Name</label>

                                   <input
                                        type="text"
                                        name="firstName"
                                        placeholder="Enter first name"
                                        value={student.firstName}
                                        onChange={handleChange}
                                        required
                                   />
                              </div>

                              {/* Last Name */}

                              <div className="form-group">
                                   <label>Last Name</label>

                                   <input
                                        type="text"
                                        name="lastName"
                                        placeholder="Enter last name"
                                        value={student.lastName}
                                        onChange={handleChange}
                                        required
                                   />
                              </div>

                              {/* Email */}

                              <div className="form-group">
                                   <label>Email Address</label>

                                   <input
                                        type="email"
                                        name="email"
                                        placeholder="Enter email address"
                                        value={student.email}
                                        onChange={handleChange}
                                        required
                                   />
                              </div>

                              {/* Contact Number */}

                              <div className="form-group">
                                   <label>Contact Number</label>

                                   <input
                                        type="tel"
                                        name="contactNo"
                                        placeholder="Enter contact number"
                                        value={student.contactNo}
                                        onChange={handleChange}
                                        required
                                   />
                              </div>

                              {/* Gender */}

                              <div className="form-group">
                                   <label>Gender</label>

                                   <select
                                        name="gender"
                                        value={student.gender}
                                        onChange={handleChange}
                                        required
                                   >
                                        <option value="">Select Gender</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                   </select>
                              </div>

                              {/* Course */}

                              <div className="form-group">
                                   <label>Course</label>

                                   <select
                                        name="course"
                                        value={student.course}
                                        onChange={handleChange}
                                        required
                                   >
                                        <option value="">Select Course</option>
                                        <option value="Java">Java</option>
                                        <option value="React">React</option>
                                        <option value="Python">Python</option>
                                        <option value="Web Development">
                                             Web Development
                                        </option>
                                   </select>
                              </div>

                              {/* Fees */}

                              <div className="form-group">
                                   <label>Fees</label>

                                   <input
                                        type="number"
                                        name="fees"
                                        placeholder="Enter course fees"
                                        value={student.fees}
                                        onChange={handleChange}
                                        min="0"
                                        step="0.01"
                                        required
                                   />
                              </div>

                              {/* Address */}

                              <div className="form-group">
                                   <label>Address</label>

                                   <textarea
                                        name="address"
                                        placeholder="Enter student address"
                                        value={student.address}
                                        onChange={handleChange}
                                        required
                                   />
                              </div>

                              {/* Buttons */}

                              <div className="form-buttons">

                                   <button
                                        type="button"
                                        className="cancel-btn"
                                        onClick={() => navigate("/students")}
                                   >
                                        Cancel
                                   </button>

                                   <button type="submit" className="save-btn" onClick={clearHandlar}>
                                        Save Student
                                   </button>

                              </div>

                         </form>

                    </div>

               </main>

          </div>

     );

}

export default AddStudent;
