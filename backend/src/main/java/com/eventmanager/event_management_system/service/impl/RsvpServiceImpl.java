package com.eventmanager.event_management_system.service.impl;

import com.eventmanager.event_management_system.dto.RsvpRequest;
import com.eventmanager.event_management_system.dto.RsvpResponse;
import com.eventmanager.event_management_system.entity.Event;
import com.eventmanager.event_management_system.entity.EventVisibility;
import com.eventmanager.event_management_system.entity.Rsvp;
import com.eventmanager.event_management_system.entity.User;
import com.eventmanager.event_management_system.exception.ResourceNotFoundException;
import com.eventmanager.event_management_system.exception.UnauthorizedActionException;
import com.eventmanager.event_management_system.repository.EventRepository;
import com.eventmanager.event_management_system.repository.RsvpRepository;
import com.eventmanager.event_management_system.repository.UserRepository;
import com.eventmanager.event_management_system.service.RsvpService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class RsvpServiceImpl implements RsvpService {

    private final RsvpRepository rsvpRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;

    @Override
    public RsvpResponse submitRsvp(Long eventId, RsvpRequest request, String userEmail) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found with id: " + eventId));

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (event.getVisibility() == EventVisibility.PRIVATE && !event.getOwner().getId().equals(user.getId())) {
            throw new UnauthorizedActionException("You cannot RSVP to a private event you don't own");
        }

        Rsvp rsvp = rsvpRepository.findByEventAndUser(event, user)
                .orElse(Rsvp.builder().event(event).user(user).build());

        rsvp.setStatus(request.getStatus());
        Rsvp saved = rsvpRepository.save(rsvp);

        return mapToResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<RsvpResponse> getRsvpsForEvent(Long eventId, String userEmail) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found with id: " + eventId));

        User requester = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (!event.getOwner().getId().equals(requester.getId())) {
            throw new UnauthorizedActionException("Only the event owner can view RSVPs");
        }

        return rsvpRepository.findByEvent(event)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private RsvpResponse mapToResponse(Rsvp rsvp) {
        return RsvpResponse.builder()
                .id(rsvp.getId())
                .eventId(rsvp.getEvent().getId())
                .userName(rsvp.getUser().getName())
                .userId(rsvp.getUser().getId())
                .status(rsvp.getStatus())
                .build();
    }
}