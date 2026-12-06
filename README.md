# Personal Academic Management System

## 1. Project Overview

The **Personal Academic Management System** is a web-based application designed to help students organize, manage and monitor their academic activities in one centralized platform.

The system allows users to manage their academic programmes, academic years, subjects, assignments, questions, answers and learning materials. It also provides file management capabilities, allowing users to upload academic documents and save external project links.

The system supports two user roles: **Student** and **Owner**. Students can manage their own academic information, while the Owner has additional administrative permissions to manage student accounts and system settings.

## 2. Project Objectives

- Provide a centralized platform for managing academic information.
- Organize academic programmes, years, subjects and assignments in a structured hierarchy.
- Allow students to store assignment questions, answers and supporting documents.
- Support uploading PDF and Word documents and saving GitHub repository links.
- Provide secure user authentication and role-based access control.
- Allow the system Owner to manage student accounts and system settings.

## 3. User Roles and Permissions

The system consists of two user roles.

### 3.1 Student

Students can:

- Register a new account.
- Log in and log out securely.
- View and manage their personal profile.
- Create and manage academic programmes.
- Organize academic years and subjects.
- Create, edit and delete assignments.
- Set assignment deadlines and track completion status.
- Store individual assignment questions and answers.
- Upload PDF and Word documents.
- Save GitHub repository links.
- Manage academic notes, lecture materials and reference documents.
- View their academic dashboard and upcoming deadlines.

### 3.2 Owner

The Owner is the system administrator and has all Student permissions, together with additional administrative responsibilities.

The Owner can:

- Access all Student features.
- Manage student accounts.
- View, update and manage student account information.
- Manage user roles and permissions.
- Manage system settings.
- Monitor system information and user activities.

**Important:** The Owner role is assigned through an authorized administrative process. Normal users cannot select the Owner role during registration.

## 4. Authentication and Access Control

The system provides a centralized authentication process for both Students and the Owner.

### Authentication Features

- Student registration.
- User login and logout.
- Secure password authentication.
- User session management.
- Role verification after login.
- Role-based access to system features.

### Authentication Workflow

1. Users access the login page.
2. New students can register for an account.
3. The system authenticates the user's credentials.
4. The system retrieves the user's assigned role.
5. The user is redirected to the appropriate dashboard.
6. Access to features is controlled according to the user's permissions.

The system uses Supabase Authentication for user authentication and PostgreSQL Row Level Security (RLS) to protect user data.

## 5. Academic Database Management

The Academic Database Management module allows users to organize academic information using a hierarchical structure.

### 5.1 Academic Structure

The system follows this hierarchy:

**Academic Programme → Academic Year → Subject → Assignment → Assignment Resources**

For example:

```text
Software Engineering
│
├── Year 1
│   ├── Programming Fundamentals
│   │   ├── Assignment 1
│   │   └── Assignment 2
│   │
│   └── Database Systems
│       └── Assignment 1
│
├── Year 2
│   ├── Software Testing
│   │   ├── Assignment 1
│   │   └── Research Coursework
│   │
│   └── Mobile Application Development
│       ├── Flutter Practical 1
│       └── Flutter Practical 2
│
└── Year 3
    ├── Subject A
    └── Subject B
```

### 5.2 Academic Programmes

Users can create and manage multiple academic programmes.

Examples:
- Software Engineering
- Internet of Things (IoT)
- Other academic programmes

### 5.3 Academic Years

Each academic programme can contain multiple academic years, such as:

- Year 1
- Year 2
- Year 3
- Year 4

### 5.4 Subjects

Each academic year can contain multiple subjects.

Subject information includes:
- Subject name.
- Subject code.
- Subject description.

### 5.5 Assignments

Each subject can contain multiple assignments.

Assignment information includes:
- Assignment title.
- Assignment description.
- Assignment deadline.
- Assignment status.
- Creation date.

Users can update their assignments and monitor their progress.

## 6. Assignment and Document Management

The Assignment Management module allows users to organize assignment questions, answers and supporting resources.

### 6.1 Assignment Questions and Answers

Users can:

- Store assignment questions individually.
- Add or edit answers for each question.
- Organize questions according to question numbers.
- Save answers for future editing.
- Manage complete assignment documents separately.

The system supports both question-based answer management and document-based assignment management.

### 6.2 Assignment Resources

Each assignment can contain multiple files and external links.

Supported resources include:

| Resource Type | Description |
|---|---|
| PDF | Assignment questions, lecture notes and reference materials. |
| Word Documents | Assignment reports, written answers and coursework documents. |
| GitHub Links | Repository URLs containing source code and project files. |

Uploaded PDF and Word files are stored in Supabase Storage. Their file paths and related information are recorded in the database. GitHub repository links are stored as external URLs.

## 7. Dashboard

The Dashboard provides an overview of academic activities.

Planned dashboard information includes:

- Total academic programmes.
- Total academic years.
- Total subjects.
- Total assignments.
- Pending assignments.
- Completed assignments.
- Upcoming assignment deadlines.

The Owner will also have access to additional administrative information.

## 8. Database Entities

The planned database consists of the following main entities:

| Entity | Description |
|---|---|
| User Profiles | Stores user profile information and assigned roles. |
| Academic Programmes | Stores academic programme information. |
| Academic Years | Stores academic years under each programme. |
| Subjects | Stores subjects under each academic year. |
| Assignments | Stores assignment information under each subject. |
| Assignment Resources | Stores uploaded files and external links. |
| Questions | Stores individual assignment questions. |
| Answers | Stores answers associated with assignment questions. |

### Database Relationships

- One user can manage multiple academic programmes.
- One academic programme can contain multiple academic years.
- One academic year can contain multiple subjects.
- One subject can contain multiple assignments.
- One assignment can contain multiple resources.
- One assignment can contain multiple questions.
- One question can have one or more saved answers.

## 9. Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development environment and build tool |
| Tailwind CSS | User interface styling |
| Supabase | Backend services |
| PostgreSQL | Relational database |
| Supabase Auth | User authentication |
| Supabase Storage | Academic document storage |
| GitHub | Version control and source code management |
| Vercel | Application deployment |

## 10. Project Structure

```text
personal-academic-system/
│
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   └── ui/
│   ├── pages/
│   │   ├── auth/
│   │   └── dashboard/
│   ├── layouts/
│   ├── lib/
│   │   └── supabaseClient.js
│   ├── hooks/
│   ├── context/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .env.local
├── .gitignore
├── eslint.config.js
├── package.json
└── vite.config.js
```

## 11. Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- Visual Studio Code
- Supabase account

### Step 1: Clone the Repository

```bash
git clone https://github.com/junwei0120/personal-academic-system.git
```

### Step 2: Navigate to the Project

```bash
cd personal-academic-system
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env.local` file in the project root.

```env
VITE_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

### Step 5: Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal to access the application.

## 12. Security

The system will implement the following security measures:

- Supabase Authentication for account management.
- Role-based access control for Students and the Owner.
- Row Level Security (RLS) to protect database records.
- Students can only access and manage their own academic information.
- Owner-only permissions for administrative functions.
- Private Supabase Storage for uploaded academic documents.
- Environment variables to protect application configuration.

The Supabase Secret Key and database password must never be exposed in frontend code or committed to GitHub.

## 13. Future Enhancements

Potential future improvements include:

- Academic progress tracking.
- Advanced assignment filtering and searching.
- Calendar view for assignment deadlines.
- Assignment status notifications.
- More detailed dashboard analytics.
- Improved document preview and organization.

## 14. Project Status

This project is currently under development. Features and database structures will be implemented progressively.