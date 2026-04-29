package com.taskmanager.controller;

import com.taskmanager.model.entity.Task;
import com.taskmanager.service.TaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class TaskController {

    @Autowired
    private TaskService taskService;

    // 1. READ: Fetch all tasks for the dashboard
    @GetMapping
    public ResponseEntity<List<Task>> getAllTasks() {
        List<Task> tasks = taskService.getAllTasks();
        return ResponseEntity.ok(tasks);
    }

    // 2. CREATE: Add a new task from the modal
    @PostMapping
    public ResponseEntity<Task> createTask(@RequestBody Task task) {
        try {
            // Default fallbacks if the frontend misses sending these
            if (task.getStatus() == null || task.getStatus().isBlank()) {
                task.setStatus("TODO");
            }
            if (task.getPriority() == null || task.getPriority().isBlank()) {
                task.setPriority("MEDIUM");
            }
            
            Task savedTask = taskService.saveTask(task);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedTask);
        } catch (Exception e) {
            System.err.println("FAILED TO SAVE TASK: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // 3. UPDATE: Change task status when dragged to a new column
    @PutMapping("/{id}/status")
    public ResponseEntity<Task> updateTaskStatus(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        try {
            Task task = taskService.getAllTasks().stream()
                    .filter(t -> t.getId().equals(id))
                    .findFirst()
                    .orElseThrow(() -> new RuntimeException("Task not found"));
            
            task.setStatus(payload.get("status"));
            Task updatedTask = taskService.saveTask(task);
            
            return ResponseEntity.ok(updatedTask);
        } catch (Exception e) {
            System.err.println("FAILED TO UPDATE STATUS: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // 4. DELETE: Remove a task completely
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id) {
        try {
            taskService.deleteTask(id);
            return ResponseEntity.noContent().build();
        } catch (Exception e) {
            System.err.println("FAILED TO DELETE TASK: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}