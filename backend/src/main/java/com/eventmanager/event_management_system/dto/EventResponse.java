package com.eventmanager.event_management_system.dto;

import com.eventmanager.event_management_system.entity.EventVisibility;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalTime;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class EventResponse {
    private Long id;
    private String title;
    private String description;
    private LocalDate date;
    private LocalTime time;
    private String location;
    private EventVisibility visibility;
    private String ownerName;
    private Long ownerId;
}