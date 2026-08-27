package com.eventmanager.event_management_system.controller;

import com.eventmanager.event_management_system.dto.RsvpRequest;
import com.eventmanager.event_management_system.dto.RsvpResponse;
import com.eventmanager.event_management_system.service.RsvpService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/events/{eventId}/rsvp")
@RequiredArgsConstructor
public class RsvpController {

    private final RsvpService rsvpService;

    @PostMapping
    public ResponseEntity<RsvpResponse> submitRsvp(@PathVariable Long eventId,
                                                   @Valid @RequestBody RsvpRequest request,
                                                   Authentication authentication) {
        String userEmail = authentication.getName();
        return ResponseEntity.ok(rsvpService.submitRsvp(eventId, request, userEmail));
    }

    @GetMapping
    public ResponseEntity<List<RsvpResponse>> getRsvps(@PathVariable Long eventId,
                                                       Authentication authentication) {
        String userEmail = authentication.getName();
        return ResponseEntity.ok(rsvpService.getRsvpsForEvent(eventId, userEmail));
    }
}