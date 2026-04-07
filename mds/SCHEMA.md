# SCHEMA.md

<!-- CLAUDE: Fill in each section based on the project's database design. Remove all comments when done. -->

## Database

<!-- CLAUDE: State the DB type and client being used. -->

**Type:**
**Client/ORM:**

## Tables

<!-- CLAUDE: Add a section per table. Follow the format below exactly. -->

### table_name

<!-- CLAUDE: Describe what this table stores in one sentence. -->

| Column     | Type | Constraints   | Description |
| ---------- | ---- | ------------- | ----------- |
| id         |      | PRIMARY KEY   |             |
| created_at |      | DEFAULT now() |             |

**Relationships:**

## <!-- CLAUDE: List foreign keys and what they reference. -->

---

## Enums / Constants

<!-- CLAUDE: List any fixed value sets used in the DB (e.g., status types, roles). -->

## Rules & Constraints

## <!-- CLAUDE: List RLS policies, unique constraints, or business rules enforced at DB level. -->

## Out of Scope

## <!-- CLAUDE: List what should never be stored in the DB for this project. -->
