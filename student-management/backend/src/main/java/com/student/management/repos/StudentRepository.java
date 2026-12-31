package com.student.management.repos;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.student.management.models.Student;

public interface StudentRepository extends JpaRepository<Student, Integer> {

	@Query(value = "SELECT * FROM student LIMIT 4", nativeQuery = true)
	List<Student> getFirstFiveStudent();
	
    @Query("SELECT s FROM Student s WHERE " +
            "LOWER(s.firstName) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(s.lastName) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(s.email) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(s.gender) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(s.course) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "CAST(s.id AS string) LIKE CONCAT('%', :keyword, '%')")
     List<Student> searchStudents(@Param("keyword") String keyword);

	List<Student> findByFirstNameContainingIgnoreCase(String name);

}
