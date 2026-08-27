package com.eventmanager.event_management_system.service.impl;

import com.eventmanager.event_management_system.dto.EventRequest;
import com.eventmanager.event_management_system.dto.EventResponse;
import com.eventmanager.event_management_system.entity.Event;
import com.eventmanager.event_management_system.entity.EventVisibility;
import com.eventmanager.event_management_system.entity.User;
import com.eventmanager.event_management_system.exception.EventConflictException;
import com.eventmanager.event_management_system.exception.ResourceNotFoundException;
import com.eventmanager.event_management_system.exception.UnauthorizedActionException;
import com.eventmanager.event_management_system.repository.EventRepository;
import com.eventmanager.event_management_system.repository.UserRepository;
import com.eventmanager.event_management_system.service.EventService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class EventServiceImpl implements EventService {

    private final EventRepository eventRepository;
    private final UserRepository userRepository;

    @Override
    public EventResponse createEvent(EventRequest request, String userEmail) {
        User owner = getUserByEmail(userEmail);

        checkForDoubleBooking(request, null);

        Event event = Event.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .date(request.getDate())
                .time(request.getTime())
                .location(request.getLocation())
                .visibility(request.getVisibility())
                .owner(owner)
                .build();

        Event saved = eventRepository.save(event);
        return mapToResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<EventResponse> getMyEvents(String userEmail) {
        User owner = getUserByEmail(userEmail);
        return eventRepository.findByOwner(owner)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<EventResponse> getPublicEvents() {
        return eventRepository.findByVisibility(EventVisibility.PUBLIC)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public EventResponse getEventById(Long id, String userEmail) {
        Event event = getEventEntity(id);

        if (event.getVisibility() == EventVisibility.PRIVATE) {
            User requester = getUserByEmail(userEmail);
            if (!event.getOwner().getId().equals(requester.getId())) {
                throw new UnauthorizedActionException("You cannot view this private event");
            }
        }

        return mapToResponse(event);
    }

    @Override
    public EventResponse updateEvent(Long id, EventRequest request, String userEmail) {
        Event event = getEventEntity(id);
        validateOwnership(event, userEmail);

        checkForDoubleBooking(request, id);

        event.setTitle(request.getTitle());
        event.setDescription(request.getDescription());
        event.setDate(request.getDate());
        event.setTime(request.getTime());
        event.setLocation(request.getLocation());
        event.setVisibility(request.getVisibility());

        Event updated = eventRepository.save(event);
        return mapToResponse(updated);
    }

    @Override
    public void deleteEvent(Long id, String userEmail) {
        Event event = getEventEntity(id);
        validateOwnership(event, userEmail);
        eventRepository.delete(event);
    }

    // ---- Helper methods ----

    /**
     * Prevents double-booking: rejects the request if another event already
     * exists at the same location, date, and time. When editing (updateEvent),
     * excludeEventId lets the event being edited ignore a "conflict" with itself.
     */
    private void checkForDoubleBooking(EventRequest request, Long excludeEventId) {
        List<Event> conflicts = eventRepository.findByLocationIgnoreCaseAndDateAndTime(
                request.getLocation().trim(),
                request.getDate(),
                request.getTime()
        );

        boolean hasConflict = conflicts.stream()
                .anyMatch(e -> excludeEventId == null || !e.getId().equals(excludeEventId));

        if (hasConflict) {
            throw new EventConflictException(
                    "Another event is already scheduled at " + request.getLocation() +
                            " on " + request.getDate() + " at " + request.getTime() + ". Please choose a different time or location."
            );
        }
    }

    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    private Event getEventEntity(Long id) {
        return eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found with id: " + id));
    }

    private void validateOwnership(Event event, String userEmail) {
        if (!event.getOwner().getEmail().equals(userEmail)) {
            throw new UnauthorizedActionException("You are not allowed to modify this event");
        }
    }

    private EventResponse mapToResponse(Event event) {
        return EventResponse.builder()
                .id(event.getId())
                .title(event.getTitle())
                .description(event.getDescription())
                .date(event.getDate())
                .time(event.getTime())
                .location(event.getLocation())
                .visibility(event.getVisibility())
                .ownerName(event.getOwner().getName())
                .ownerId(event.getOwner().getId())
                .build();
    }
}