# Hexagonal Architecture (Ports & Adapters)

This `mf-host` app is structured into layers to promote separation of concerns and testability.

- domain: Business entities, value objects, domain services, and domain events. No framework imports.
- application: Use cases (application services), input/output ports, DTOs. Orchestrates domain logic.
- infrastructure: Adapters that implement output ports (HTTP, persistence, storage, etc.). Framework-specific.
- ui: Inbound adapters (Angular components, routing). Layout lives here.

Layout components (header, sidebar, body) are in `ui/layout` and are standalone Angular components.