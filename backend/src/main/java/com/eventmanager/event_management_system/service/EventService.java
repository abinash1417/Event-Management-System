package com.eventmanager.event_management_system.service;

import com.eventmanager.event_management_system.dto.EventRequest;
import com.eventmanager.event_management_system.dto.EventResponse;

import java.util.List;

public interface EventService {
    EventResponse createEvent(EventRequest request, String userEmail);
    List<EventResponse> getMyEvents(String userEmail);
    List<EventResponse> getPublicEvents();
    EventResponse getEventById(Long id, String userEmail);
    EventResponse updateEvent(Long id, EventRequest request, String userEmail);
    void deleteEvent(Long id, String userEmail);
}