# Field Service GPS Polling Battery Drain
- **Target:** skill/playbooks/operations-and-logistics/supply-and-delivery/field-service-and-dispatch.md
- **Rule:** * **[GPS Polling Battery Drain]**: High frequency location polling when static causes severe battery drain and server load -> Implement exponential backoff for GPS polling when technician device is stationary
- **Source Context:** Field service mobile application dispatch tracking
- **Evidence:** Device battery graphs showing accelerated drain during idle periods due to continuous background GPS pings
