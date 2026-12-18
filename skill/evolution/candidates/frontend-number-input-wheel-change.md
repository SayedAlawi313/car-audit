# Candidate: Prevent Wheel Scrolling from Changing Focused Quantities

Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Prevent wheel events from changing a focused quantity input, or use a text input with numeric input mode when spin-button behavior is unnecessary; page scrolling should not silently alter an order value.
Source Context: Checkout quantity selector
Evidence: Scrolling while a number input remains focused can increment or decrement its value without an intentional edit.
