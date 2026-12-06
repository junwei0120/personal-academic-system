# Personal Academic Management System

A web-based academic management system designed to help university
students organise and manage their academic programmes, semesters,
subjects, assignments, and learning materials in one place.

The system also includes an Owner role for managing the programme
catalogue, student accounts, and platform administration.

> **Project status:** Initial project setup and database table creation
> have been completed. Row Level Security (RLS) has been enabled on the
> database tables. Access policies, authentication workflows,
> application features, and secure administrative operations are still
> part of the implementation roadmap.

## Table of Contents

-   [Project Objectives](#project-objectives)
-   [Main User Roles](#main-user-roles)
-   [Core Features](#core-features)
-   [Academic Structure](#academic-structure)
-   [Database Design](#database-design)
-   [Technology Stack](#technology-stack)
-   [Project Setup](#project-setup)
-   [Environment Variables](#environment-variables)
-   [Security and Data Management](#security-and-data-management)
-   [Development Roadmap](#development-roadmap)
-   [Future Features](#future-features)

## Project Objectives

The main objectives are to:

-   Provide students with a central place to manage their academic
    information.
-   Allow students to manage more than one academic programme under one
    account.
-   Organise academic information using academic years, semesters, and
    subjects.
-   Help students track assignments, due dates, progress, and related
    resources.
-   Allow the Owner to maintain the available programme types and
    academic programmes.
-   Provide administrative tools to manage student accounts and maintain
    system rules.
-   Keep each student's academic records private from other students.

## Main User Roles

### 1. Student

Students use the system to manage their own academic information.

Students can:

-   Register for an account and log in or log out.
-   Manage their own profile information.
-   Add and manage multiple academic programmes under one account.
-   View and manage the academic years for each programme.
-   Add and manage semesters under each academic year.
-   Add and manage subjects under each semester.
-   Create, update, and delete their own assignments.
-   Set assignment due dates and track assignment status.
-   Upload assignment documents and attach external links.
-   Access their own academic records and resources.

**Programme enrolment rule:** A student may enrol in multiple different
academic programmes, but the same specific programme can only be added
once to the same account. Existing programme records should be retained
when a programme is completed, paused, or archived.

### 2. Owner

The Owner is the system administrator. The Owner uses the same login
page as students, but the system grants access according to the account
role.

The Owner can:

-   Perform the same academic management activities available to a
    student.
-   Create, update, and deactivate programme types.
-   Create, update, and deactivate academic programmes.
-   View and manage student accounts.
-   View students' academic records when administration is necessary.
-   Edit or delete student academic records when necessary.
-   Issue warnings to student accounts.
-   Suspend student accounts.
-   Reactivate suspended accounts.
-   Permanently delete student accounts when required by system rules.
-   Manage system settings in future development.

The Owner role must not be selectable during public student
registration. Owner accounts must be created or assigned securely
through an administrative process.

## Core Features

### Account and Profile Management

-   Student registration.
-   Login and logout.
-   User profile management.
-   Role-based access for Student and Owner.
-   Account status management, including active and suspended status.

### Academic Programme Management

-   Students can add multiple programmes to their account.
-   Each programme has its own academic years and academic records.
-   Students can track programme status:
    -   Active
    -   Completed
    -   Paused
    -   Archived
-   Students cannot enrol in the same specific programme more than once.

### Programme Catalogue Management

The Owner manages two separate catalogue sections:

**Programme Types** - Examples: Diploma, Degree, Master, and PhD. - Each
programme type has a name, description, and active/inactive status.

**Academic Programmes** - Examples: Bachelor of Software Engineering and
Diploma in Information Technology. - Each academic programme belongs to
one programme type. - Programme information includes programme name,
programme code, duration, total academic years, description, and status.

Programme types and academic programmes that are already in use should
normally be deactivated instead of deleted. An inactive programme should
not be available for new enrolments, while existing student records
remain accessible.

### Academic Year and Semester Management

-   Each student programme can contain multiple academic years.
-   Each academic year can contain multiple semesters.
-   The number of semesters is not fixed to two.
-   Academic years and semesters can have names, numbers, and optional
    start and end dates.

### Subject Management

-   Students can add multiple subjects under each semester.
-   Subject information can include subject name, subject code, and
    description.

### Assignment Management

-   Students can create and manage assignments under each subject.
-   Assignment information includes title, description, due date, and
    status.
-   Assignment statuses:
    -   Not Started
    -   In Progress
    -   Completed

### Assignment Resource Management

Each assignment can contain multiple resources, such as:

-   Uploaded assignment question documents.
-   Completed assignment answer documents.
-   Supporting documents and reference materials.
-   External links to useful websites or online resources.

Uploaded files are stored in private Supabase Storage. The database
stores the file path and related metadata. External links are stored as
URLs.

## Academic Structure

The planned academic hierarchy is:

``` text
Student Profile
└── Student Programmes
    └── Academic Years
        └── Semesters
            └── Subjects
                └── Assignments
                    └── Assignment Resources
```

Each student programme has its own academic structure. This keeps the
records for different programmes separate under the same student
account.

## Database Design

The initial database contains 10 main tables.

  -----------------------------------------------------------------------
  Table                               Purpose
  ----------------------------------- -----------------------------------
  `profiles`                          Stores user profile information,
                                      role, and account status.

  `programme_types`                   Stores programme categories such as
                                      Diploma, Degree, Master, and PhD.

  `academic_programmes`               Stores the academic programmes
                                      available in the system.

  `student_programmes`                Connects students to the programmes
                                      they enrol in.

  `academic_years`                    Stores the academic years for each
                                      student programme.

  `semesters`                         Stores semesters under each
                                      academic year.

  `subjects`                          Stores subjects under each
                                      semester.

  `assignments`                       Stores assignments under each
                                      subject.

  `assignment_resources`              Stores uploaded file metadata and
                                      external links for assignments.

  `user_account_actions`              Keeps a record of Owner actions
                                      such as warnings, suspensions,
                                      reactivations, and deletions.
  -----------------------------------------------------------------------

### Important Database Relationships

-   One programme type can have many academic programmes.
-   One academic programme can be used by many students.
-   One student can have many student programme records.
-   One student programme can have many academic years.
-   One academic year can have many semesters.
-   One semester can have many subjects.
-   One subject can have many assignments.
-   One assignment can have many resources.

### Account Action History

The `user_account_actions` table records administrative actions. The
affected user's identifier is retained as a historical value rather than
a foreign key, so the audit record can remain after the user's profile
is deleted. The administrator identifier references the administrator
profile and is set to `NULL` if that profile is deleted.

### Future Optional Tables

The following tables may be considered in a later version:

-   `study_resources` -- for general study materials not linked to a
    specific assignment.
-   `study_notes` -- for students to create and manage personal study
    notes.

These are not part of the initial 10-table database.

## Technology Stack

  Area                   Technology
  ---------------------- -------------------------
  Frontend               React.js
  Build Tool             Vite
  Programming Language   JavaScript
  Styling                Tailwind CSS v4
  Routing                React Router
  Backend Services       Supabase
  Database               PostgreSQL (Supabase)
  Authentication         Supabase Auth
  File Storage           Supabase Storage
  Supabase Client        `@supabase/supabase-js`
  Form Handling          React Hook Form
  Icons                  Lucide React
  Code Quality           ESLint
  Version Control        Git and GitHub
  Deployment             Vercel

The initial version uses Supabase for backend services. A separate
Express.js or Node.js backend is not planned at this stage.

## Project Setup

### Prerequisites

Install the following before running the project:

-   Node.js and npm.
-   Git.
-   A code editor such as Visual Studio Code.
-   A Supabase account.

### Installation

1.  Clone the repository:

    ``` bash
    git clone <your-repository-url>
    ```

2.  Open the project folder:

    ``` bash
    cd personal-academic-system
    ```

3.  Install dependencies:

    ``` bash
    npm install
    ```

4.  Create the environment file as described in [Environment
    Variables](#environment-variables).

5.  Start the development server:

    ``` bash
    npm run dev
    ```

6.  Open the local URL displayed in the terminal.

### Useful Commands

``` bash
# Start the development server
npm run dev

# Create a production build
npm run build

# Preview the production build
npm run preview

# Run ESLint
npx eslint .
```

## Environment Variables

Create a `.env.local` file in the project root:

``` env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

The Supabase client is configured in:

`src/lib/supabaseClient.js`

Example:

``` javascript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)
```

Do not commit `.env.local` to GitHub. Do not put a Supabase
secret/service-role key or database password in frontend code or any
`VITE_` environment variable. Configure production environment variables
separately in Vercel.

## Security and Data Management

Security is an important part of the system.

-   Row Level Security (RLS) is enabled on the initial database tables.
-   RLS policies must be created and tested before the application is
    used with real student data.
-   Students should only be able to access and manage their own academic
    records.
-   Owner permissions must be enforced securely by database policies or
    trusted server-side operations, not only by hiding or showing
    frontend pages.
-   Public registration must always create a Student account by default.
-   Students must not be able to change their own role or account
    status.
-   Private assignment files must be protected by Storage access
    policies.
-   Programme enrolment must validate that the selected programme and
    its programme type are active.
-   Administrative actions should be recorded in `user_account_actions`.

### Permanent Student Account Deletion

The planned deletion process is:

1.  The Owner selects the student account for deletion.
2.  The Owner enters the exact registered email address to confirm the
    action.
3.  A secure server-side process verifies the request.
4.  The student's uploaded Storage files are deleted.
5.  The student's account and associated academic records are deleted.
6.  The deletion action remains in the administrative audit history.

The deletion process must not rely on frontend code or expose the
Supabase service-role key. If Storage deletion fails, the process must
stop and report the failure rather than claiming that deletion was
completed. Database cascade rules do not automatically delete files from
Supabase Storage.

## Development Roadmap

The project will be developed in stages.

-   [x] Create the React + Vite project.
-   [x] Configure Tailwind CSS v4.
-   [x] Install the main frontend dependencies.
-   [x] Create a Supabase project.
-   [x] Configure the Supabase client and environment variables.
-   [x] Finalise the initial database structure.
-   [x] Create the 10 initial database tables in Supabase.
-   [x] Enable RLS on the 10 initial tables.
-   [ ] Create and test database RLS policies.
-   [ ] Create automatic Student profile creation after registration.
-   [ ] Implement registration, login, logout, and session handling.
-   [ ] Implement role-based page access for Student and Owner.
-   [ ] Build the student dashboard.
-   [ ] Build profile management.
-   [ ] Build programme catalogue management for the Owner.
-   [ ] Build student programme enrolment management.
-   [ ] Build academic year and semester management.
-   [ ] Build subject management.
-   [ ] Build assignment management and status tracking.
-   [ ] Build assignment file upload and external link management.
-   [ ] Build Owner student-account management.
-   [ ] Implement warning, suspension, and reactivation workflows.
-   [ ] Implement secure permanent account deletion and audit logging.
-   [ ] Test access control, data validation, and core workflows.
-   [ ] Deploy the application to Vercel.

## Future Features

The following ideas may be considered after the core system is working:

-   Personal study notes.
-   General study resource library.
-   Improved dashboard summaries.
-   More detailed academic progress tracking.
-   Additional system settings for the Owner.

These features are not part of the initial implementation unless they
are added to the project scope later.
