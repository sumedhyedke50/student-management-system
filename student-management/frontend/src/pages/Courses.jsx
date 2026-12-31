import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import axios from 'axios';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';

export default function Courses() {

  const [searchName, setSearchName] = useState();
  const [isClick, setIsClick] = useState();
  const [oneCourse, setOneCourse] = useState();
  const [allCourse, setAllCourse] = useState([])
  const nav = useNavigate();

  useEffect((e) => {
    axios.get("http://localhost:8080/api/courses/all")
      .then((response) => {
        setAllCourse(response.data)
        console.log(response.data);
      })
      .catch((error) => {
        toast.error("cant load the courses...")
      });
  }, [])

  const handleSearch = (e) => {
    e.preventDefault(); // Prevents the page from reloading when clicking Search
    axios.get("http://localhost:8080/api/courses/" + searchName)
      .then((e) => {
        setOneCourse(e.data);
        setIsClick(true);
      })
      .catch((e) => {
        toast.error("courses not found )...")
      })
  };

  const deletecourse = (deleteId) => {
    const isConfirmed = window.confirm("Are you sure you want to delete this?")
    if(isConfirmed === true){
      axios.delete("http://localhost:8080/api/courses/"+deleteId)
      .then((response)=>{
        toast.success("course deleted..")
      }).catch((error)=>{
        toast.error("course can't deleted...")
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
            <h2>Course Management</h2>
            <p>Manage all registered courses</p>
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
              <h3>All Courses</h3>
              <p>View and manage course records</p>
            </div>

            {/* Add Student Button */}
            <button onClick={() => { nav("/addcourse") }} className="add-student-btn">+ Add New Course</button>

          </div>

          {/* Search Section */}

          <div className="student-search-section">

            <form >

              <input
                type="text"
                placeholder="Search Course By ID, Name ..."
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)} />

              <button type="submit" onClick={handleSearch}>
                Search
              </button>

            </form>

          </div>


          {/* Course Table */}

          <div className="student-table-card">

            <div className="student-table-heading">
              <h3>Student Records</h3>
            </div>

            <div className="student-table-wrapper">

              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>CourseName</th>
                    <th>Fees</th>
                    <th>Description</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {
                    isClick ? oneCourse.map((course) => (
                      <tr key={course.courseId}>
                        <td>{course.courseId}</td>
                        <td>{course.courseName}</td>
                        <td>{course.fees}</td>
                        <td>{course.description}</td>
                        <td>
                          <button className="btn">Edit</button>
                          <button className="btn">Delete</button>
                        </td>
                      </tr>
                    )) : allCourse.map((course) => (
                      <tr key={course.courseId}>
                        <td>{course.courseId}</td>
                        <td>{course.courseName}</td>
                        <td>{course.fees}</td>
                        <td>{course.description}</td>
                        <td>
                          <button className="btn">Edit</button>
                          <button className="btn" onClick= {(e) => {
                            deletecourse(course.courseId);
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