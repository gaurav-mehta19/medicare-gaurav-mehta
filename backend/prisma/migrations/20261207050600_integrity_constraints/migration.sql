CREATE UNIQUE INDEX "appointments_doctor_slot_active_key"
  ON "appointments" ("doctor_id", "appointment_date", "slot_time")
  WHERE "status" <> 'CANCELLED';

CREATE UNIQUE INDEX "appointments_patient_slot_active_key"
  ON "appointments" ("patient_id", "appointment_date", "slot_time")
  WHERE "status" <> 'CANCELLED';

ALTER TABLE "medicines"
  ADD CONSTRAINT "medicines_stock_non_negative" CHECK ("stock" >= 0),
  ADD CONSTRAINT "medicines_price_non_negative" CHECK ("price" >= 0);

ALTER TABLE "doctors"
  ADD CONSTRAINT "doctors_fee_non_negative" CHECK ("consultation_fee" >= 0),
  ADD CONSTRAINT "doctors_experience_non_negative" CHECK ("experience_years" >= 0),
  ADD CONSTRAINT "doctors_rating_range" CHECK ("rating" >= 0 AND "rating" <= 5);

ALTER TABLE "patients"
  ADD CONSTRAINT "patients_age_range" CHECK ("age" IS NULL OR ("age" >= 0 AND "age" <= 130));

ALTER TABLE "reviews"
  ADD CONSTRAINT "reviews_rating_range" CHECK ("rating" BETWEEN 1 AND 5);

ALTER TABLE "prescription_items"
  ADD CONSTRAINT "prescription_items_quantity_positive" CHECK ("quantity" >= 1);

ALTER TABLE "order_items"
  ADD CONSTRAINT "order_items_quantity_positive" CHECK ("quantity" >= 1),
  ADD CONSTRAINT "order_items_price_non_negative" CHECK ("price" >= 0);

ALTER TABLE "orders"
  ADD CONSTRAINT "orders_total_non_negative" CHECK ("total_amount" >= 0);

ALTER TABLE "lab_tests"
  ADD CONSTRAINT "lab_tests_price_non_negative" CHECK ("price" >= 0),
  ADD CONSTRAINT "lab_tests_turnaround_positive" CHECK ("turnaround_hours" >= 1);

CREATE INDEX "users_name_lower_idx" ON "users" (lower("name"));
CREATE INDEX "medicines_name_lower_idx" ON "medicines" (lower("name"));
