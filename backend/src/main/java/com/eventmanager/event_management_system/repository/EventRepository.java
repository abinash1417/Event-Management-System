package com.eventmanager.event_management_system.repository;

import com.eventmanager.event_management_system.entity.Event;
import com.eventmanager.event_management_system.entity.EventVisibility;
import com.eventmanager.event_management_system.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public interface EventRepository extends JpaRepository<Event, Long> {
    List<Event> findByOwner(User owner);
    List<Event> findByVisibility(EventVisibility visibility);

    List<Event> findByLocationIgnoreCaseAndDateAndTime(String location, LocalDate date, LocalTime time);
}