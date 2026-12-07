# MediCare ER Diagram

The diagram renders on GitHub. Table and column names match the PostgreSQL schema in [`database/schema.sql`](../database/schema.sql).

```mermaid
erDiagram
    users ||--o| doctors : "has profile"
    users ||--o| patients : "has profile"
    users ||--o{ refresh_tokens : "signs in with"
    users ||--o{ notifications : receives
    specializations ||--o{ doctors : groups
    doctors ||--o{ appointments : attends
    patients ||--o{ appointments : books
    appointments ||--o| prescriptions : "results in"
    appointments ||--o| reviews : "rated by"
    doctors ||--o{ reviews : receives
    patients ||--o{ reviews : writes
    doctors ||--o{ prescriptions : writes
    patients ||--o{ prescriptions : owns
    prescriptions ||--|{ prescription_items : contains
    medicines ||--o{ prescription_items : "prescribed as"
    patients ||--o{ orders : places
    prescriptions ||--o{ orders : "fulfilled by"
    orders ||--|{ order_items : contains
    medicines ||--o{ order_items : "sold as"
    lab_tests ||--o{ lab_bookings : "booked as"
    patients ||--o{ lab_bookings : books
    doctors ||--o{ lab_bookings : orders
    prescriptions ||--o{ lab_bookings : requests

    users {
        int id PK
        varchar name
        varchar email UK
        varchar password_hash
        varchar phone
        enum role "ADMIN, DOCTOR, PATIENT, PHARMACIST"
        boolean is_active
        timestamptz created_at
    }
    refresh_tokens {
        int id PK
        int user_id FK
        varchar token_hash UK "sha256 of the cookie value"
        timestamptz expires_at
        timestamptz revoked_at
    }
    specializations {
        int id PK
        varchar name UK
        varchar department
        text symptoms "searchable keywords"
    }
    doctors {
        int id PK
        int user_id FK,UK
        varchar specialization FK
        varchar qualifications
        int experience_years
        decimal consultation_fee
        decimal rating
        int rating_count
        text bio
        jsonb timings "slot minutes and weekly sessions"
        boolean is_available
    }
    patients {
        int id PK
        int user_id FK,UK
        int age
        enum gender
        varchar blood_group
        varchar address
        varchar allergies
        varchar emergency_contact
    }
    appointments {
        int id PK
        int patient_id FK
        int doctor_id FK
        date appointment_date
        time slot_time
        text reason
        enum status "CONFIRMED, COMPLETED, CANCELLED, NO_SHOW"
        decimal consultation_fee "fee snapshot at booking"
        varchar cancel_reason
    }
    prescriptions {
        int id PK
        int appointment_id FK,UK
        int doctor_id FK
        int patient_id FK
        varchar diagnosis
        text notes
    }
    prescription_items {
        int id PK
        int prescription_id FK
        int medicine_id FK
        varchar dose
        varchar frequency
        varchar duration
        int quantity
    }
    medicines {
        int id PK
        varchar name UK
        varchar category
        decimal price
        int stock "CHECK stock >= 0"
        date expiry_date
        boolean is_active "soft delete flag"
    }
    orders {
        int id PK
        int patient_id FK
        int prescription_id FK
        decimal total_amount
        enum status "PENDING, DELIVERED, CANCELLED"
    }
    order_items {
        int id PK
        int order_id FK
        int medicine_id FK
        int quantity
        decimal price "price snapshot at order"
    }
    lab_tests {
        int id PK
        varchar name UK
        decimal price
        int turnaround_hours
        boolean is_active
    }
    lab_bookings {
        int id PK
        int patient_id FK
        int lab_test_id FK
        int ordered_by_doctor_id FK
        int prescription_id FK
        date booking_date
        enum status "BOOKED, SAMPLE_COLLECTED, REPORT_READY"
        decimal price
        text result_summary
        varchar report_file
    }
    reviews {
        int id PK
        int doctor_id FK
        int patient_id FK
        int appointment_id FK,UK
        int rating "CHECK 1 to 5"
        varchar comment
    }
    notifications {
        int id PK
        int user_id FK
        enum type
        varchar title
        varchar message
        boolean is_read
    }
```

## Integrity rules enforced by the database

| Rule | Mechanism |
| --- | --- |
| A doctor cannot have two active appointments in the same slot | Partial unique index `appointments_doctor_slot_active_key` on `(doctor_id, appointment_date, slot_time) WHERE status <> 'CANCELLED'` |
| A patient cannot hold two active appointments at the same time | Partial unique index `appointments_patient_slot_active_key` on `(patient_id, appointment_date, slot_time) WHERE status <> 'CANCELLED'` |
| Stock can never go negative | `CHECK (stock >= 0)` on `medicines`, plus an atomic conditional decrement inside the order transaction |
| One prescription and one review per appointment | Unique `appointment_id` on `prescriptions` and `reviews` |
| A medicine appears once per prescription and once per order | Composite unique keys on `prescription_items` and `order_items` |
| Medical history is never lost | `ON DELETE RESTRICT` on clinical foreign keys; accounts and medicines are deactivated with `is_active`, never deleted |
| Ratings, quantities, prices and fees stay in range | `CHECK` constraints on `reviews.rating`, item quantities, prices and fees |
