-- 1. Create Users Table
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255)
);

-- 2. Create User Roles (Matches @ElementCollection in Java)
CREATE TABLE user_roles (
    user_id BIGINT NOT NULL,
    roles VARCHAR(50),
    CONSTRAINT fk_user_roles FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 3. Create Tasks Table (Added created_at for better sorting)
CREATE TABLE tasks (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    priority VARCHAR(20) DEFAULT 'MEDIUM', -- LOW, MEDIUM, HIGH
    status VARCHAR(20) DEFAULT 'TODO',    -- TODO, IN_PROGRESS, COMPLETED
    due_date TIMESTAMP,
    user_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_user_task FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- 4. Seed Data (Password is 'password')
INSERT INTO users (email, password, name) 
VALUES ('user@example.com', '$2a$10$8.UnVuG9HHgffUDAlk8qnOn526jsxyDnFP1mLzUctKy2Ezu8GERAe', 'John Doe');

-- Assign role to the user we just created
INSERT INTO user_roles (user_id, roles) 
VALUES ((SELECT id FROM users WHERE email = 'user@example.com'), 'ROLE_USER');