package com.assignment.employeemanagement.repository;

import com.assignment.employeemanagement.entity.Employee;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.time.LocalDate;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
class EmployeeRepositoryTest {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Test
    void testSaveAndFindById() {
        Employee employee = new Employee(null, "John Doe", "john@example.com", "IT", "Developer", 50000.0,
                LocalDate.now());
        Employee savedEmployee = employeeRepository.save(employee);

        Long id = savedEmployee.getId();
        if (id == null) throw new IllegalStateException("ID must not be null");
        Optional<Employee> foundEmployee = employeeRepository.findById(id);

        assertThat(foundEmployee).isPresent();
        assertThat(foundEmployee.get().getName()).isEqualTo("John Doe");
    }
}
