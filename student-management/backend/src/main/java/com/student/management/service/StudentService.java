package com.student.management.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.student.management.exception.StudentNotFoundException;
import com.student.management.models.Student;
import com.student.management.repos.StudentRepository;

@Service
public class StudentService {

	private final StudentRepository stdRepo;

	public StudentService(StudentRepository stdRepo) {
		this.stdRepo = stdRepo;
	}

	public Student addNewStudent(Student std) {
		return stdRepo.save(std);
	}

	public List<Student> getAllStudents() {
		return stdRepo.findAll();
	}

	public Student getStudentById(int id) {

		return stdRepo.findById(id)
				.orElseThrow(() -> new StudentNotFoundException("Student Not Found With This Id " + id));

	}

	public Student updateStudent(Student std) {
		return stdRepo.save(std);
	}

	public void deleteStudentById(int id) {
		stdRepo.deleteById(id);
	}

	public List<Student> getFiveStudents() {
		return stdRepo.getFirstFiveStudent();

	}

	public List<Student> searchStudents(String keyword) {

		return stdRepo.searchStudents(keyword);
	}

}
