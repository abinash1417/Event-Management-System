package com.eventmanager.event_management_system.controller;

import com.eventmanager.event_management_system.dto.EventRequest;
import com.eventmanager.event_management_system.dto.EventResponse;
import com.eventmanager.event_management_system.service.EventService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/events")
@RequiredArgsConstructor
public class EventController {

    private final EventService eventService;

    @PostMapping
    public ResponseEntity<EventResponse> createEvent(@Valid @RequestBody EventRequest request,
                                                     Authentication authentication) {
        String userEmail = authentication.getName();
        return ResponseEntity.ok(eventService.createEvent(request, userEmail));
    }

    @GetMapping("/my")
    public ResponseEntity<List<EventResponse>> getMyEvents(Authentication authentication) {
        String userEmail = authentication.getName();
        return ResponseEntity.ok(eventService.getMyEvents(userEmail));
    }

    @GetMapping("/public")
    public ResponseEntity<List<EventResponse>> getPublicEvents() {
        return ResponseEntity.ok(eventService.getPublicEvents());
    }

    @GetMapping("/{id}")
    public ResponseEntity<EventResponse> getEventById(@PathVariable Long id,
                                                      Authentication authentication) {
        String userEmail = authentication != null ? authentication.getName() : null;
        return ResponseEntity.ok(eventService.getEventById(id, userEmail));
    }

    @PutMapping("/{id}")
    public ResponseEntity<EventResponse> updateEvent(@PathVariable Long id,
                                                     @Valid @RequestBody EventRequest request,
                                                     Authentication authentication) {
        String userEmail = authentication.getName();
        return ResponseEntity.ok(eventService.updateEvent(id, request, userEmail));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEvent(@PathVariable Long id, Authentication authentication) {
        String userEmail = authentication.getName();
        eventService.deleteEvent(id, userEmail);
        return ResponseEntity.noContent().build();
    }
}