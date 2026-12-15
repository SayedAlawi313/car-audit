# Candidate: Timezone Boundary Overnight Flight Booking
Target: playbooks/operations-and-logistics/events-and-travel/travel-itineraries-and-bookings.md
Rule: Normalize itinerary event times to UTC with local offset preserve when calculating hotel check-in dates across international date line flight crossings.
Source Context: Flight and hotel booking synchronization pipeline
Evidence: Hotel reservations booked for incorrect calendar days when flight arrival crosses midnight date-line boundaries in local time representations.
