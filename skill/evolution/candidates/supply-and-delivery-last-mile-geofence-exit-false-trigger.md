# Candidate: Last Mile Geofence Exit False Trigger
Target: skill/playbooks/operations-and-logistics/supply-and-delivery/field-service-and-dispatch.md
Rule: Require consecutive GPS location updates outside geofence boundary before marking delivery attempt as abandoned to prevent location jitter false exits.
Source Context: Mobile courier tracking app and dispatcher service
Evidence: Temporary GPS inaccuracy causes immediate automated task cancellation while driver is still at customer location.
