import { pgEnum } from "drizzle-orm/pg-core";

export const membershipRoleEnum = pgEnum("membership_role", [
  "owner",
  "admin",
  "manager",
  "worker",
]);

export const recordStatusEnum = pgEnum("record_status", [
  "active",
  "archived",
]);

export const projectStatusEnum = pgEnum("project_status", [
  "draft",
  "quoted",
  "approved",
  "in_progress",
  "completed",
  "cancelled",
]);

export const materialCategoryEnum = pgEnum("material_category", [
  "panel",
  "solid_wood",
  "edge_band",
  "hardware",
  "other",
]);

export const grainDirectionEnum = pgEnum("grain_direction", [
  "none",
  "length",
  "width",
  "both",
]);