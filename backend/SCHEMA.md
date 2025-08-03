# Cycling Infrastructure Database Schema

## Table Structure

### locations
| Column    | Type         | Description                                  |
|-----------|--------------|----------------------------------------------|
| id        | integer (PK) | Unique identifier for the location           |
| name      | string       | Name of the location (city, borough, etc.)   |
| parent_id | integer (FK) | Self-referencing for location hierarchy      |
| lat       | decimal      | Latitude coordinate                          |
| lng       | decimal      | Longitude coordinate                         |
| metadata  | JSONB        | Additional data (e.g., codes, notes)         |

### infrastructure_types
| Column      | Type         | Description                                  |
|-------------|--------------|----------------------------------------------|
| id          | integer (PK) | Unique identifier for the type               |
| name        | string       | Type name (e.g., cycle lane, bike rack)      |
| description | text         | Description of the type                      |
| metadata    | JSONB        | Additional type-specific data                |

### cycling_infrastructure
| Column        | Type         | Description                                  |
|---------------|--------------|----------------------------------------------|
| id            | integer (PK) | Unique identifier for the infrastructure     |
| location_id   | integer (FK) | References `locations.id`                    |
| type_id       | integer (FK) | References `infrastructure_types.id`         |
| geometry      | geometry     | Geospatial shape (point, line, polygon)      |
| status        | string       | Status (e.g., active, planned, removed)      |
| metadata      | JSONB        | Additional infrastructure data               |

### cycling_accidents
| Column        | Type         | Description                                  |
|---------------|--------------|----------------------------------------------|
| id            | integer (PK) | Unique identifier for the accident           |
| location_id   | integer (FK) | References `locations.id`                    |
| date          | date         | Date of the accident                         |
| severity      | string       | Severity (e.g., slight, serious, fatal)      |
| geometry      | geometry     | Geospatial point or area of accident         |
| metadata      | JSONB        | Additional accident data                     |

## Relationships & Indexing
- **Location hierarchy**: `parent_id` in `locations` enables nested regions.
- **Type categorization**: `type_id` in `cycling_infrastructure` links to `infrastructure_types`.
- **Geospatial**: `geometry` columns in `cycling_infrastructure` and `cycling_accidents` support spatial queries and mapping.
- **Extensibility**: All tables use `metadata` (JSONB) for flexible, future-proof data storage.

---

## ER Diagram

```mermaid
erDiagram
    LOCATIONS ||--o{ LOCATIONS : parent_id
    LOCATIONS ||--o{ CYCLING_INFRASTRUCTURE : location_id
    INFRASTRUCTURE_TYPES ||--o{ CYCLING_INFRASTRUCTURE : type_id
    LOCATIONS ||--o{ CYCLING_ACCIDENTS : location_id

    LOCATIONS {
      int id PK
      string name
      int parent_id FK
      decimal lat
      decimal lng
      jsonb metadata
    }
    INFRASTRUCTURE_TYPES {
      int id PK
      string name
      text description
      jsonb metadata
    }
    CYCLING_INFRASTRUCTURE {
      int id PK
      int location_id FK
      int type_id FK
      geometry geometry
      string status
      jsonb metadata
    }
    CYCLING_ACCIDENTS {
      int id PK
      int location_id FK
      date date
      string severity
      geometry geometry
      jsonb metadata
    }
```

---

**Note:** The ER diagram uses [Mermaid](https://mermaid-js.github.io/mermaid/#/) syntax, which can be rendered in supported Markdown viewers or GitHub.
