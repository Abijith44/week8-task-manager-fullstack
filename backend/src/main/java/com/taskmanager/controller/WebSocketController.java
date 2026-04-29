package com.taskmanager.controller;

import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

import com.taskmanager.model.entity.Task;

@Controller
public class WebSocketController {

    @MessageMapping("/task.add")
    @SendTo("/topic/tasks")
    public Task broadcastTask(Task task) {
        // This pushes the new task data to all connected clients
        return task;
    }
}