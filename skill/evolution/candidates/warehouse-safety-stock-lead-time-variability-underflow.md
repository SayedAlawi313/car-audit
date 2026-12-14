# Candidate: Warehouse Safety Stock Lead Time Variability Underflow

Target: playbooks/operations-and-logistics/supply-and-delivery/inventory-and-fulfillment-ops.md
Rule: When calculating inventory reorder points, relying solely on average supplier lead times without factoring in lead time standard deviation causes stockout underflows during supplier shipping delays; incorporate lead time variance into safety stock formulas.
Source Context: Supply chain warehouse inventory planning and reorder automation engine
Evidence: Warehouse experienced total stockout on high-demand SKU when supplier lead time doubled without triggering safety stock adjustment.
