# Taskly

Next.js app for Taskly (tasks / projects management), built with React, TypeScript, Tailwind CSS, and pnpm.

## Setup

### Prerequisites

- Node.js 20+
- pnpm (this repo only allows pnpm)

### Install

    pnpm install

### Environment

1. Copy `.env.example` to `.env.local`
2. Fill in:

| Variable                        | Description                |
| ------------------------------- | -------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | Supabase project URL       |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon (public) key |

Do not commit `.env.local`.

### Run

    pnpm dev

Open http://localhost:3000.

### Other scripts

| Command             | Description             |
| ------------------- | ----------------------- |
| `pnpm build`        | Production build        |
| `pnpm start`        | Start production server |
| `pnpm lint`         | ESLint                  |
| `pnpm format`       | Prettier write          |
| `pnpm format:check` | Prettier check          |

---

## Shared Components

### 1. Overview

This document is the reference for Taskly’s shared UI components — the building blocks reused across auth, the app shell, and feature screens.

**Purpose**

- Show which components are shared vs screen-specific
- Document where each component is used so new screens stay consistent
- Link screenshots from design so engineers can match layout, variants, and states without guessing

**Scope**
Covers components that appear on more than one screen in the Taskly design, including:

- Auth flows (Sign Up, Login, Forgot Password, Reset Password, Accept Invitation)
- App shell (sidebar, profile, mobile header/drawer, bottom navigation)
- Recurring patterns on Projects, Members, Epics, Tasks, Weekly Planner, and Statistics

---

### 2. Shared Components Summary

| #   | Component                | Description                                                | Used In                                                                                                                            | Screenshot                                                                                             |
| --- | ------------------------ | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 1   | Logo                     | Taskly Logo                                                | Auth pages, Accept Invitation, Sidebar, mobile header                                                                              | [Screenshot](screenshots/logo.png)                                                                     |
| 2   | Sidebar                  | Main application navigation                                | All authenticated desktop screens                                                                                                  | [Screenshot 1](screenshots/sidebar-expanded.png)<br>[Screenshot 2](screenshots/sidebar-collapsed.png)  |
| 3   | Profile                  | Shows the current user's name, role, and avatar            | All authenticated desktop screens                                                                                                  | [Screenshot](screenshots/profile.png)                                                                  |
| 4   | Mobile header and drawer | Mobile top bar with menu button, and the navigation drawer | All authenticated mobile screens                                                                                                   | [Screenshot 1](screenshots/mobile-menu-closed.png)<br>[Screenshot 2](screenshots/mobile-menu-open.png) |
| 5   | Mobile bottom navigation | Mobile tab bar for switching between sections              | All authenticated mobile screens                                                                                                   | [Screenshot](screenshots/mobile-bottom-menu.png)                                                       |
| 6   | Breadcrumbs              | Shows the user's location within a project                 | Add / Edit Project, Project Members, Add Epic, Project Epics, Tasks Board                                                          | [Screenshot](screenshots/breadcrumb.png)                                                               |
| 7   | Page header              | Page title with optional description and primary actions   | Projects, Add / Edit Project, Members, Add Epic, Epics, Tasks Board, Weekly Planner                                                | [Screenshot](screenshots/page-header.png)                                                              |
| 8   | Button                   | Primary, secondary, and text actions                       | Nearly every screen                                                                                                                | [Screenshot](screenshots/button.png)                                                                   |
| 9   | Input                    | Standard labeled text field, including the password field  | Sign Up, Login, Forgot Password, Reset Password, Add / Edit Project, Add Epic, Epic Details, Add Task, Task Details, Invite Member | [Screenshot](screenshots/input.png)                                                                    |
| 10  | Textarea                 | Multi-line text field, optionally with a character counter | Add / Edit Project, Add Epic, Epic Details, Add Task, Task Details                                                                 | [Screenshot](screenshots/textarea.png)                                                                 |
| 11  | Select                   | Dropdown for choosing one option                           | Add Epic, Epic Details, Add Task, Task Details, My Statistics                                                                      | [Screenshot](screenshots/select.png)                                                                   |
| 12  | Date field               | Field for choosing or showing a single date                | Add Epic, Epic Details, Add Task, Task Details                                                                                     | [Screenshot](screenshots/date-field.png)                                                               |
| 13  | Search input             | Text field for filtering a list                            | Project Epics, Tasks Board                                                                                                         | [Screenshot](screenshots/search-input.png)                                                             |
| 14  | Password requirements    | Live checklist of password rules                           | Sign Up, Reset Password                                                                                                            | [Screenshot](screenshots/password-requirements.png)                                                    |
| 15  | Auth card                | Centered card with title, subtitle, and form               | Sign Up, Login, Forgot Password, Reset Password                                                                                    | [Screenshot](screenshots/auth-card.png)                                                                |
| 16  | Modal                    | Popup dialog on desktop, bottom sheet on mobile            | Epic Details, Add Task, Task Details, Invite Member                                                                                | [Screenshot 1](screenshots/modal-desktop.png)<br>[Screenshot 2](screenshots/modal-mobile.png)          |
| 17  | Avatar                   | Rounded shape with a person's initials                     | Topbar, Project Members, Project Epics, Epic Details, Tasks Board, Add Task, Task Details                                          | [Screenshot](screenshots/avatar.png)                                                                   |
| 18  | Badge                    | Small colored pill showing a role or status                | Project Members, Tasks Board (mobile), My Statistics                                                                               | [Screenshot](screenshots/badge.png)                                                                    |
| 19  | ID tag                   | Short identifier such as EPIC-102 or TASK-1024             | Project Epics, Epic Details, Tasks Board, Task Details                                                                             | [Screenshot](screenshots/id-tag.png)                                                                   |
| 20  | Pagination               | Page number controls for long lists                        | Projects List, Project Epics                                                                                                       | [Screenshot](screenshots/pagination.png)                                                               |
| 21  | Empty state              | Message shown when there is no data yet                    | Projects List, Project Epics, Epic Details, Tasks Board, My Statistics                                                             | [Screenshot](screenshots/empty-state.png)                                                              |
| 22  | Error state              | Message and retry action shown when loading fails          | Projects List, Project Members, Project Epics                                                                                      | [Screenshot](screenshots/error-state.png)                                                              |
| 23  | Loading skeleton         | Placeholder shapes shown while data loads                  | Projects List, Project Members, Project Epics                                                                                      | [Screenshot](screenshots/loading-skeleton.png)                                                         |

---

### 3. Component Details

#### Logo

- **Purpose / reuse:** Brand mark used across auth and the app shell so every screen feels like the same product.
- **Variants / states:** Default logo.
- **Screens:** Auth pages, Accept Invitation, Sidebar, mobile header.
- **Screenshots:** [logo](screenshots/logo.png)

#### Sidebar

- **Purpose / reuse:** Main desktop navigation for authenticated pages.
- **Variants / states:** Expanded; collapsed.
- **Screens:** All authenticated desktop screens.
- **Screenshots:** [expanded](screenshots/sidebar-expanded.png), [collapsed](screenshots/sidebar-collapsed.png)

#### Profile

- **Purpose / reuse:** Shows the signed-in user (name, role, avatar) in the shell.
- **Variants / states:** Default profile block.
- **Screens:** All authenticated desktop screens.
- **Screenshots:** [profile](screenshots/profile.png)

#### Mobile header and drawer

- **Purpose / reuse:** Mobile top bar and slide-out nav (same destinations as the sidebar).
- **Variants / states:** Menu closed; menu open.
- **Screens:** All authenticated mobile screens.
- **Screenshots:** [closed](screenshots/mobile-menu-closed.png), [open](screenshots/mobile-menu-open.png)

#### Mobile bottom navigation

- **Purpose / reuse:** Fixed tab bar for main mobile sections.
- **Variants / states:** Active and inactive tab items.
- **Screens:** All authenticated mobile screens.
- **Screenshots:** [bottom nav](screenshots/mobile-bottom-menu.png)

#### Breadcrumbs

- **Purpose / reuse:** Shows where the user is inside a project hierarchy.
- **Variants / states:** Default trail.
- **Screens:** Add / Edit Project, Project Members, Add Epic, Project Epics, Tasks Board.
- **Screenshots:** [breadcrumb](screenshots/breadcrumb.png)

#### Page header

- **Purpose / reuse:** Page title, optional description, and primary actions.
- **Variants / states:** Title with optional actions.
- **Screens:** Projects, Add / Edit Project, Members, Add Epic, Epics, Tasks Board, Weekly Planner.
- **Screenshots:** [page header](screenshots/page-header.png)

#### Button

- **Purpose / reuse:** Shared actions on forms, lists, and dialogs.
- **Variants / states:** Primary, secondary, text.
- **Screens:** Nearly every screen.
- **Screenshots:** [button](screenshots/button.png)

#### Input

- **Purpose / reuse:** Labeled text fields (including password) shared across auth and forms.
- **Variants / states:** Default text; password field.
- **Screens:** Sign Up, Login, Forgot Password, Reset Password, Add / Edit Project, Add Epic, Epic Details, Add Task, Task Details, Invite Member.
- **Screenshots:** [input](screenshots/input.png)

#### Textarea

- **Purpose / reuse:** Multi-line text; optional character counter on longer fields.
- **Variants / states:** Default; with counter when shown in design.
- **Screens:** Add / Edit Project, Add Epic, Epic Details, Add Task, Task Details.
- **Screenshots:** [textarea](screenshots/textarea.png)

#### Select

- **Purpose / reuse:** Single-option dropdowns on create/edit and filter UIs.
- **Variants / states:** Closed; open.
- **Screens:** Add Epic, Epic Details, Add Task, Task Details, My Statistics.
- **Screenshots:** [select](screenshots/select.png)

#### Date field

- **Purpose / reuse:** Pick or display a single date.
- **Variants / states:** Default date field.
- **Screens:** Add Epic, Epic Details, Add Task, Task Details.
- **Screenshots:** [date field](screenshots/date-field.png)

#### Search input

- **Purpose / reuse:** Filter lists without a separate search screen.
- **Variants / states:** Default search field.
- **Screens:** Project Epics, Tasks Board.
- **Screenshots:** [search input](screenshots/search-input.png)

#### Password requirements

- **Purpose / reuse:** Live checklist of password rules while the user types.
- **Variants / states:** Rules met / unmet.
- **Screens:** Sign Up, Reset Password.
- **Screenshots:** [password requirements](screenshots/password-requirements.png)

#### Auth card

- **Purpose / reuse:** Centered auth layout (title, subtitle, form) reused on every auth screen.
- **Variants / states:** Default card.
- **Screens:** Sign Up, Login, Forgot Password, Reset Password.
- **Screenshots:** [auth card](screenshots/auth-card.png)

#### Modal

- **Purpose / reuse:** Overlay for details and create flows instead of full-page redirects.
- **Variants / states:** Desktop popup; mobile bottom sheet.
- **Screens:** Epic Details, Add Task, Task Details, Invite Member.
- **Screenshots:** [desktop](screenshots/modal-desktop.png), [mobile](screenshots/modal-mobile.png)

#### Avatar

- **Purpose / reuse:** Person marker with initials (or image) across shell and people UIs.
- **Variants / states:** Light (member lists); dark (topbar).
- **Screens:** Topbar, Project Members, Project Epics, Epic Details, Tasks Board, Add Task, Task Details.
- **Screenshots:** [avatar](screenshots/avatar.png)

#### Badge

- **Purpose / reuse:** Compact role or status label.
- **Variants / states:** Colored pills by role/status as in design.
- **Screens:** Project Members, Tasks Board (mobile), My Statistics.
- **Screenshots:** [badge](screenshots/badge.png)

#### ID tag

- **Purpose / reuse:** Short stable IDs like `EPIC-102` / `TASK-1024`.
- **Variants / states:** Default ID chip.
- **Screens:** Project Epics, Epic Details, Tasks Board, Task Details.
- **Screenshots:** [id tag](screenshots/id-tag.png)

#### Pagination

- **Purpose / reuse:** Page controls for long lists.
- **Variants / states:** Default pagination.
- **Screens:** Projects List, Project Epics.
- **Screenshots:** [pagination](screenshots/pagination.png)

#### Empty state

- **Purpose / reuse:** Message when a list or view has no data yet.
- **Variants / states:** Default empty message.
- **Screens:** Projects List, Project Epics, Epic Details, Tasks Board, My Statistics.
- **Screenshots:** [empty state](screenshots/empty-state.png)

#### Error state

- **Purpose / reuse:** Error message and retry when loading fails.
- **Variants / states:** Default error + retry.
- **Screens:** Projects List, Project Members, Project Epics.
- **Screenshots:** [error state](screenshots/error-state.png)

#### Loading skeleton

- **Purpose / reuse:** Placeholder shapes while data loads.
- **Variants / states:** Default skeleton blocks.
- **Screens:** Projects List, Project Members, Project Epics.
- **Screenshots:** [loading skeleton](screenshots/loading-skeleton.png)

---

### 4. Screen Coverage

- Sign Up
- Login
- Forgot Password
- Reset Password
- Accept Invitation
- Projects List
- Add / Edit Project
- Project Members
- Add Epic
- Project Epics
- Epic Details
- Tasks Board
- Add Task
- Task Details
- Invite Member
- Weekly Planner
- My Statistics
- Authenticated desktop shell
- Authenticated mobile shell
