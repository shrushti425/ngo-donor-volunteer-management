# SevaLedger: A Relational Management System for NGO Donors, Volunteers, and Campaigns

A web application that gives non-profit organisations a single, structured system for managing donors, volunteers, fundraising campaigns, donations, and receipts. It was developed as a Database Management Systems (DBMS) project, with a relational schema at its core and a React and Supabase application built on top of it.

---

## Table of Contents

1. [Overview](#overview)
2. [Motivation](#motivation)
3. [Problem Statement](#problem-statement)
4. [Key Features](#key-features)
5. [System Design](#system-design)
6. [Tech Stack](#tech-stack)
7. [Repository Structure](#repository-structure)
8. [Getting Started](#getting-started)
9. [Security Considerations](#security-considerations)
10. [Limitations](#limitations)
11. [Future Work](#future-work)

---

## Overview

SevaLedger organises the core records an NGO works with and the relationships between them. Donors make donations toward campaigns, volunteers are assigned to campaigns, and every donation can produce a receipt. An interactive dashboard presents these records in one place, so staff can look up and update information without moving between separate spreadsheets.

## Motivation

This project was built to apply relational database design to a real-world domain with clear data relationships. NGO operations suit that purpose: they involve several linked entities, sensitive personal data, and reporting needs that a well-designed schema serves directly.

Designing for this domain also meant treating practical concerns as part of the database problem, including unique identifiers for tracking records, referential integrity between donors, campaigns, and donations, and access control over personal data.

## Problem Statement

Small and mid-sized NGOs often keep donor lists, volunteer rosters, and campaign budgets in separate spreadsheets or documents. This makes it hard to answer basic questions reliably:

- Who has donated, how much, and to which campaign?
- Which volunteers are available and what skills do they have?
- How far along is a campaign relative to its budget?
- Where is the record behind a given receipt?

SevaLedger addresses this by storing all of these records in one relational database with enforced relationships, and exposing them through a single web interface.

## Key Features

- **Donor management:** store donor name, contact details, PAN, and address
- **Volunteer management:** track skills, availability, and campaign assignments
- **Campaign management:** record campaign type, budget, and progress
- **Donation tracking:** record donations and link each one to a donor and a campaign
- **Receipt generation:** produce receipts and maintain a record of them
- **Interactive dashboard:** a consolidated view of donors, volunteers, campaigns, and donations
- **Relational integrity:** foreign key constraints keep records consistent across tables
- **Unique identifiers:** each record carries a unique ID for reliable tracking
- **Row-Level Security (RLS):** access to data is controlled at the database level

## System Design

### Entities

| Entity | Key attributes |
|---|---|
| Donor | Name, contact, PAN, address |
| Volunteer | Skills, availability, assigned campaign |
| Campaign | Type, budget, progress |
| Donation | Amount, linked donor, linked campaign |
| Receipt | Generated from a donation |

### Relationships

- A donor can make many donations.
- A campaign can receive many donations.
- A donation belongs to one donor and one campaign.
- Volunteers are assigned to campaigns.
- A donation can have a receipt.

Referential integrity between these entities is enforced with foreign keys in PostgreSQL.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling and UI | Tailwind CSS, Lucide React icons |
| Backend and database | Supabase (PostgreSQL) |
| Access control | Supabase Row-Level Security |
| Code quality | ESLint, TypeScript |

## Repository Structure

```
.
├── src/
│   ├── components/     # UI components (dashboard, forms, tables)
│   ├── lib/            # Supabase client configuration
│   ├── App.tsx         # Application root
│   └── main.tsx        # Entry point
├── supabase/
│   └── migrations/     # SQL schema and RLS policies
├── .env.example        # Required environment variables
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js and npm or yarn
- A Supabase project

### Installation

```bash
git clone https://github.com/shrushti425/<repo-name>.git
cd <repo-name>
npm install
```

### Database setup

1. Create a project in Supabase.
2. Run the SQL files in `supabase/migrations/` in the Supabase SQL editor to create the tables, foreign keys, and RLS policies.

### Environment variables

Create a `.env` file in the project root:

```
VITE_SUPABASE_URL=<your-supabase-project-url>
VITE_SUPABASE_ANON_KEY=<your-supabase-anon-key>
```

### Run

```bash
npm run dev
```

The application runs at the local address printed by Vite.

## Security Considerations

The system stores personal data, including contact details, addresses, and PAN numbers, so access control is part of the design rather than an add-on.

- Row-Level Security policies restrict which rows each authenticated user can read or modify.
- Only the Supabase anon key is used in the client; the service role key must never be committed or exposed to the frontend.
- The `.env` file is excluded from version control.

## Limitations

- The system is a course-scale prototype and has not been load tested.
- PAN and other personal identifiers are stored as plain fields; production use would need field-level encryption and an audit trail.
- Reporting is limited to the dashboard views; there is no export of financial reports.
- There are no automated tests.

## Future Work

- Role-based access for administrators, coordinators, and read-only users
- Exportable donation and campaign reports in PDF and CSV
- Email delivery of receipts
- Audit logging of changes to donor and donation records
- Automated tests for the data layer and key workflows
