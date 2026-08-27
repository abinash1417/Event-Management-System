package com.eventmanager.event_management_system.service;

import com.eventmanager.event_management_system.dto.*;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
}