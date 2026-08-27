package com.eventmanager.event_management_system.dto;

import com.eventmanager.event_management_system.entity.RsvpStatus;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class RsvpRequest {

    @NotNull(message = "RSVP status is required")
    private RsvpStatus status;
}