package com.student.management.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.student.management.models.Student;
import com.student.management.service.StudentService;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "*")
public class StudentController {

	private final StudentService stdService;

	public StudentController(StudentService stdService) {
		this.stdService = stdService;
	}

	@PostMapping("/create")
	public ResponseEntity<Student> addNewStudent(@RequestBody Student std) {
		Student stdd = stdService.addNewStudent(std);
		return ResponseEntity.status(HttpStatus.CREATED).body(stdd);
	}

	@GetMapping("/")
	public List<Student> getAllStudents() {
		return stdService.getAllStudents();
	}
	
	@GetMapping("/five")
	public List<Student> getFiveStudents() {
		return stdService.getFiveStudents();
	}
	
	@GetMapping("/search/{keyword}")
	public List<Student> searchStudents(@PathVariable String keyword) {
		List<Student> std= 	stdService.searchStudents(keyword);
		System.err.println(std);
		return std;
	}
	
	

	@GetMapping("/{id}")
	public ResponseEntity<Student> getStudentById(@PathVariable int id) {

		Student std = stdService.getStudentById(id);
		return ResponseEntity.status(HttpStatus.OK).body(std);

	}

	@PutMapping
	public Student updateStudent(@RequestBody Student std) {
		return stdService.updateStudent(std);
	}

	@DeleteMapping("/{id}")
	public void deleteStudentById(@PathVariable int id) {
		stdService.deleteStudentById(id);
	}

}
