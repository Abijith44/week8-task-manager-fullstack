package com.taskmanager.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.taskmanager.model.entity.Task;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    // Basic CRUD methods are inherited from JpaRepository
}