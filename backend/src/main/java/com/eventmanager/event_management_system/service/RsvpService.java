package com.eventmanager.event_management_system.service;

import com.eventmanager.event_management_system.dto.RsvpRequest;
import com.eventmanager.event_management_system.dto.RsvpResponse;

import java.util.List;

public interface RsvpService {
    RsvpResponse submitRsvp(Long eventId, RsvpRequest request, String userEmail);
    List<RsvpResponse> getRsvpsForEvent(Long eventId, String userEmail);
}