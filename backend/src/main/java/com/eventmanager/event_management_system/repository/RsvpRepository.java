package com.eventmanager.event_management_system.repository;

import com.eventmanager.event_management_system.entity.Event;
import com.eventmanager.event_management_system.entity.Rsvp;
import com.eventmanager.event_management_system.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RsvpRepository extends JpaRepository<Rsvp, Long> {
    Optional<Rsvp> findByEventAndUser(Event event, User user);
    List<Rsvp> findByEvent(Event event);
}