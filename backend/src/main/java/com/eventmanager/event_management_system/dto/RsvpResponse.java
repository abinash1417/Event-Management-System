package com.eventmanager.event_management_system.dto;

import com.eventmanager.event_management_system.entity.RsvpStatus;
import lombok.*;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class RsvpResponse {
    private Long id;
    private Long eventId;
    private String userName;
    private Long userId;
    private RsvpStatus status;
}