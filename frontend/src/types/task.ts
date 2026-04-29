export type Priority = 'LOW' | 'MEDIUM' | 'HIGH';
export type Status = 'TODO' | 'IN_PROGRESS' | 'COMPLETED';

export interface Task {
    id?: number;
    title: string;
    description: string;
    priority: Priority;
    status: Status;
    dueDate?: string;
}

export interface User {
    email: string;
    name?: string;
    roles: string[];
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface AuthResponse {
    token: string;
    user: User;
}