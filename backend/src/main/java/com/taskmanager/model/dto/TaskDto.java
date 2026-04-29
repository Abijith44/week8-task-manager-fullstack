package com.taskmanager.model.dto;

import com.taskmanager.model.enums.Priority;
import com.taskmanager.model.enums.Status;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class TaskDto {
    private Long id;
    private String title;
    private String description;
    private Priority priority;
    private Status status;
    private LocalDateTime dueDate;
}