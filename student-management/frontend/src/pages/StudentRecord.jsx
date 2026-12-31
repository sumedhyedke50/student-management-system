import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';

export default function StudentRecord() {

     const [fiveStudents, setFiveStudents] = useState([]);

     useEffect((e) => {
          axios.get("http://localhost:8080/api/students/five")
               .then((response) => {
                    setFiveStudents(response.data);

               })
               .catch((error) => {
                    toast.error("cant load the students...")
               });
     }, [])

     const deletestudent = (studentId) => {
          const isConfirmed = window.confirm("Are you sure you want to delete this?")
          if (isConfirmed === true) {
               axios.delete("http://localhost:8080/api/students/" + studentId)
                    .then((response) => {
                         toast.success("student deleted ...")
                    }).catch((error) => {
                         toast.error("student not deleted..")
                    })
          }
     }

     const check = ()=>{
          alert("function call...")
     }

     return (
          <>
               <div className="students-section">

                    <div className="section-header">
                         <h3>Recent Students</h3>
                         <button >View All</button>
                    </div>

                    <div className="table-wrapper">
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
                                   {fiveStudents.map((student) => (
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
                                                  <button className="btn" onClick={()=>{
                                                       check()   
                                                  }}>Edit</button>
                                                  <button className="btn" onClick={(e) => {
                                                       deletestudent(student.studentId);
                                                  }}>Delete</button>
                                             </td>
                                        </tr>
                                   ))}
                              </tbody>
                         </table>
                    </div>
               </div>

          </>

     )
}
