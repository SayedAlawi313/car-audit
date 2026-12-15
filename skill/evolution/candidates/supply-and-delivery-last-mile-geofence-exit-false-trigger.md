# Candidate: Last Mile Geofence Exit False Trigger
Target: playbooks/operations-and-logistics/supply-and-delivery/last-mile-and-courier-delivery.md
Rule: Require consecutive GPS location updates outside geofence boundary before marking delivery attempt as abandoned to prevent location jitter false exits.
Source Context: Mobile courier tracking app and dispatcher service
Evidence: Temporary GPS inaccuracy causes immediate automated task cancellation while driver is still at customer location.
