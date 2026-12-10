# Student Study Hub

**Share and find study notes easily.**

Student Study Hub is a full-stack web application designed to help students create, organize, manage, and share their study notes. It provides authenticated access to a personalized dashboard, notes management, and profile updates.

## Live Application

[Open Student Study Hub](https://wdd430-student-study-hub-team2.vercel.app/)

## GitHub Repository

https://github.com/bennyasi/wdd430-student-study-hub

## Team Members

| Name | Role |
|---|---|
| Castor Josue | Team Leader |
| Benedicta Etim | Team Member |
| Corbin Van Scheltema | Team Member |
| Artur Calderon | Team Member |
| Obicheozo Lily Nkeiruka | Team Member |

## Technologies

- Next.js with App Router
- React
- TypeScript
- Tailwind CSS
- Neon PostgreSQL
- Auth.js v5 (NextAuth.js)
- bcryptjs
- Zod

## Main Features

- User registration
- Secure user login and logout
- Protected student dashboard
- Study notes creation
- Notes retrieval and organization
- Notes editing and deletion
- User profile retrieval
- Authenticated profile name updates
- Database-backed user and notes management
## Reusable UI Components

The application uses shared components to maintain consistent layouts, forms, buttons, and feedback across multiple pages.

- `PageContainer` - Provides consistent page layout and spacing.
- `PageHeading` - Displays reusable page titles and descriptions.
- `FormField` - Provides consistently styled and labeled form inputs.
- `PrimaryButton` - Provides reusable buttons with consistent styling and focus states.
- `FeedbackMessage` - Displays accessible success and error messages.

## Database

The application uses Neon PostgreSQL.

### Main database models

**Users**
- Stores user account information.
- Stores securely hashed passwords.
- Supports account registration and authentication.
- Supports retrieving and updating profile information.

**Notes**
- Stores study notes.
- Associates notes with their owners.
- Supports creating, retrieving, updating, and deleting notes.

## Authentication

The application uses Auth.js v5 with the Credentials provider.

Passwords are hashed using bcryptjs before storage and verified during login.

Authenticated sessions use JWT strategy. Protected pages and API endpoints verify the current user's session.

## API Documentation

| Endpoint | Method | Description |
|---|---|---|
| `/api/auth/register` | POST | Registers a new user |
| `/api/[...nextauth]` | GET, POST | Handles Auth.js authentication |
| `/api/notes` | GET | Retrieves the signed-in user's notes |
| `/api/notes` | POST | Creates a new note |
| `/api/notes/[id]` | PUT | Updates an existing note |
| `/api/notes/[id]` | DELETE | Deletes an existing note |
| `/api/profile` | PATCH | Updates the authenticated user's name |

API operations use authenticated user information to restrict access to personal records.

## Getting Started

### Prerequisites

- Node.js
- npm
- A Neon PostgreSQL database
- An Auth.js secret

### 1. Clone the repository

```bash
git clone https://github.com/bennyasi/wdd430-student-study-hub.git
cd wdd430-student-study-hub
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root.

Add the following variables:

```env
DATABASE_URL=your_neon_postgresql_connection_string
AUTH_SECRET=your_auth_secret
```

Use your own Neon database connection string and a securely generated authentication secret.

Never commit `.env.local` or expose database credentials.

### 4. Run the development server

```bash
npm run dev
```

Open:

http://localhost:3000

### 5. Run checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Deployment Instructions

The application is deployed using Vercel.

To deploy:

1. Import the GitHub repository into Vercel.
2. Select Next.js as the Framework Preset.
3. Leave Root Directory empty because the application is in the repository root.
4. Configure `DATABASE_URL` and `AUTH_SECRET` in the Vercel project environment variables.
5. Deploy the application.
6. Verify the production application and authentication flows.

The project can also be deployed from the linked local project using:

```bash
vercel --prod
```

## Testing Instructions

A grader can test the application by:

1. Opening the production application.
2. Creating an account through Register.
3. Signing in through Login.
4. Accessing the protected Dashboard.
5. Creating, viewing, editing, and deleting notes.
6. Updating the profile name.
7. Refreshing the profile page to confirm the update was saved.
8. Logging out.

No pre-created demo credentials are provided. Graders can register their own test accounts.

## Mobile Lighthouse Results

Latest recorded production dashboard test (December 8, 2026):

| Category | Score |
|---|---:|
| Performance | 96 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

The homepage's separately recorded Lighthouse results were Performance 75, Accessibility 95, Best Practices 100, and SEO 100.

Scores can vary between testing sessions and devices.

## Known Issues and Future Improvements

- Further optimize JavaScript execution and unused JavaScript, especially on the homepage and login page.
- Continue accessibility testing across all pages and verify WCAG AA and AAA contrast using CSS Overview.
- Expand the reusable component library.
- Continue improving responsive layouts and user experience.
- Add further automated testing for authentication and database operations.

## Project Scope

Student Study Hub demonstrates authenticated access, database-backed notes management, user registration, profile updates, and API-based communication with Neon PostgreSQL.

The project was developed as part of the WDD430 Team 2 course project.
