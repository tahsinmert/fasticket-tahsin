# Fasticket - Event Ticketing Platform

Fasticket is a comprehensive event ticketing platform built with Next.js 14+, TypeScript, Supabase, and Tailwind CSS.

## Features

- ✅ User Authentication & Authorization (Supabase Auth)
- ✅ User Profile Management (with avatar upload)
- ✅ Organization Management (create, manage, invite members)
- ✅ Event Management (create, edit, publish events)
- ✅ Ticket Booking System (book, cancel tickets)
- ✅ Role-Based Access Control (Organizers, Members, Users)
- ✅ Responsive UI (Mobile, Tablet, Desktop)
- ✅ Dark/Light Theme Support

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage (for avatars)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Supabase account and project
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Frontend-CMT-PZR-16-19/fasticket.git
cd fasticket
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
```

4. Run database migrations:
- Go to your Supabase project dashboard
- Navigate to SQL Editor
- Run the migration script from `supabase/migrations/001_initial_schema.sql`

5. Set up Storage Bucket:
- Go to Storage in Supabase dashboard
- Create a new bucket named `profiles`
- Make it public
- Set up RLS policies (see RFC-003 for details)

6. Run the development server:
```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
fasticket/
├── app/                    # Next.js App Router pages
│   ├── auth/              # Authentication pages
│   ├── events/            # Event pages
│   ├── organizations/     # Organization pages
│   ├── profile/           # Profile pages
│   └── my-tickets/        # Booking pages
├── components/            # React components
│   ├── events/           # Event-related components
│   ├── organizations/    # Organization components
│   ├── bookings/         # Booking components
│   ├── profile/          # Profile components
│   ├── layout/           # Layout components
│   └── ui/               # UI components (shadcn/ui)
├── lib/                  # Utility functions
│   ├── auth/             # Authentication helpers
│   └── supabase/         # Supabase clients
├── types/                # TypeScript type definitions
├── supabase/             # Database migrations
└── docs/                 # RFC documents
```

## Database Schema

The database schema includes:
- `profiles` - User profiles
- `organizations` - Organizations
- `organization_members` - Organization memberships
- `events` - Events
- `bookings` - Ticket bookings

See `supabase/migrations/001_initial_schema.sql` for full schema details.

## Features Implementation

### Authentication (RFC-002)
- Email/Password authentication
- Role-based access control
- Organization-based permissions

### User Profile (RFC-003)
- Profile editing
- Avatar upload
- Bio management

### Organizations (RFC-004)
- Create organizations
- Manage members
- Invite users
- Role management (Organizer/Member)

### Events (RFC-005)
- Create events
- Publish/Draft events
- Event listing with filters
- Event detail pages

### Bookings (RFC-006)
- Book tickets
- Cancel bookings
- View booking history
- Booking codes

### UI/UX (RFC-007)
- Responsive navigation
- Footer
- Homepage with featured events
- Mobile-friendly design

## API Routes

The project uses Supabase client-side queries with Row Level Security (RLS) for data access control. No custom API routes are required for basic functionality.

## Security

- Row Level Security (RLS) policies on all tables
- Server-side permission checks
- Client-side permission checks for UX
- Secure file uploads with validation

## Deployment

### Vercel Deployment

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Supabase Setup

1. Run migrations in Supabase SQL Editor
2. Create storage bucket for profiles
3. Set up RLS policies
4. Configure authentication settings

## Development

### Running Tests

```bash
npm run lint
```

### Building for Production

```bash
npm run build
```

### Starting Production Server

```bash
npm start
```

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues and questions, please open an issue on GitHub.

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Database and Auth by [Supabase](https://supabase.com/)
