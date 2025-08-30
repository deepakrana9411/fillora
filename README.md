# Fillora - AI-Powered Job Application Automation Platform

Fillora is a comprehensive Chrome Extension Dashboard for automating job applications with AI-powered matching, profile management, and application tracking.

## 🚀 Features

### Core Functionality

- **AI-Powered Job Matching** - Smart job recommendations based on profile and preferences
- **Automated Applications** - Schedule and automate job applications across multiple platforms
- **Profile Vault** - Comprehensive professional profile management
- **Application Tracker** - Real-time tracking of job applications and responses
- **Document Builder** - CV and Cover Letter generation with templates
- **Analytics Dashboard** - Detailed insights and performance metrics

### User Management

- **Authentication System** - Secure sign-up/sign-in with Supabase Auth
- **14-Day Free Trial** - Full access to premium features during trial
- **Subscription Tiers** - Free and Premium plans with feature restrictions
- **Onboarding Flow** - Guided setup for new users

### Premium Features

- **Advanced Automation** - Schedule applications across multiple job boards
- **Priority Support** - Dedicated customer support
- **Enhanced Analytics** - Advanced reporting and insights
- **Document Templates** - Professional CV and cover letter templates
- **Profile Optimization** - AI-powered profile enhancement suggestions

## 🛠 Technology Stack

### Frontend

- **React 18** with TypeScript
- **Tailwind CSS v4** for styling
- **Shadcn/ui** component library
- **Lucide React** for icons
- **Recharts** for data visualization

### Backend

- **Supabase** for database and authentication
- **Supabase Edge Functions** with Deno runtime
- **Hono** web framework for API endpoints
- **PostgreSQL** database with RLS (Row Level Security)

### Development Tools

- **Figma Make** for rapid prototyping
- **Chrome Extension** architecture ready
- **Responsive Design** for desktop and mobile

## 📊 Database Schema

### Core Tables

#### `users_profiles`

Extends Supabase auth.users with application-specific data

```sql
- id: UUID (Primary Key, References auth.users)
- full_name: TEXT
- subscription_type: TEXT ('free', 'premium')
- trial_ends_at: TIMESTAMPTZ
- is_trial_active: BOOLEAN
- has_completed_onboarding: BOOLEAN
- created_at/updated_at: TIMESTAMPTZ
```

#### `personal_info`

User's personal information for profile

```sql
- id: UUID (Primary Key)
- user_id: UUID (Foreign Key)
- full_name, email, phone, location: TEXT
- website, linkedin, github: TEXT
- bio: TEXT
- gender, custom_gender: TEXT
```

#### `professional_info`

Professional overview and career information

```sql
- id: UUID (Primary Key)
- user_id: UUID (Foreign Key)
- current_title: TEXT
- experience_level: TEXT
```

#### `skills`

User's technical and professional skills

```sql
- id: UUID (Primary Key)
- user_id: UUID (Foreign Key)
- skill_name: TEXT
- proficiency_level: TEXT
```

#### `education`

Educational background

```sql
- id: UUID (Primary Key)
- user_id: UUID (Foreign Key)
- degree, institution: TEXT
- graduation_year, gpa: TEXT
```

#### `work_experience`

Professional work history

```sql
- id: UUID (Primary Key)
- user_id: UUID (Foreign Key)
- job_title, company, location: TEXT
- start_date, end_date: DATE
- is_current: BOOLEAN
- description: TEXT
```

#### `job_preferences`

User's job search preferences and automation settings

```sql
- id: UUID (Primary Key)
- user_id: UUID (Foreign Key)
- preferred_roles, preferred_locations: JSONB
- job_types, work_arrangements: JSONB
- salary_range_min, salary_range_max: INTEGER
- preferred_industries, company_sizes: JSONB
- automation_enabled: BOOLEAN
- daily_application_limit: INTEGER
- schedule_days, schedule_times: JSONB
```

#### `job_applications`

Track job applications and their status

```sql
- id: UUID (Primary Key)
- user_id: UUID (Foreign Key)
- job_title, company, location: TEXT
- salary, job_url: TEXT
- status: TEXT ('applied', 'pending', 'interview', 'rejected', 'offer', 'accepted')
- application_date: TIMESTAMPTZ
- notes: TEXT
```

#### `documents`

User uploaded documents (resumes, cover letters, portfolios)

```sql
- id: UUID (Primary Key)
- user_id: UUID (Foreign Key)
- document_type: TEXT ('resume', 'cover_letter', 'portfolio')
- file_name, file_url: TEXT
- file_size: INTEGER
```

#### `profile_settings`

User preferences and privacy settings

```sql
- id: UUID (Primary Key)
- user_id: UUID (Foreign Key)
- visibility: TEXT ('public', 'limited', 'private')
- job_alerts, newsletter: BOOLEAN
```

## 🔧 Setup Instructions

### Prerequisites

- Node.js 18+ and npm/yarn
- Supabase account and project
- Environment variables configured

### Environment Variables

Create a `.env.local` file with:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### Installation

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up Supabase project and configure environment variables
4. Initialize database schema: `POST /make-server-7eedd34f/init-database`
5. Start development server: `npm run dev`

### Database Setup

The database schema is automatically created when you call the initialization endpoint:

```bash
curl -X POST "https://your-project.supabase.co/functions/v1/make-server-7eedd34f/init-database" \
  -H "Authorization: Bearer YOUR_ANON_KEY"
```

## 📡 API Endpoints

### Authentication

- `POST /make-server-7eedd34f/auth/signup` - User registration
- `POST /make-server-7eedd34f/auth/signin` - User login

### Profile Management

- `POST /make-server-7eedd34f/profile/personal` - Save personal information
- `POST /make-server-7eedd34f/profile/professional` - Save professional information
- `POST /make-server-7eedd34f/profile/education` - Save education data
- `POST /make-server-7eedd34f/profile/job-preferences` - Save job preferences
- `GET /make-server-7eedd34f/profile/:userId` - Get complete profile

### Application Management

- `POST /make-server-7eedd34f/applications` - Create job application
- `GET /make-server-7eedd34f/applications` - Get user applications

### Analytics

- `GET /make-server-7eedd34f/analytics/dashboard` - Get dashboard statistics

### Automation

- `POST /make-server-7eedd34f/automation/start` - Start job application automation

## 🎨 Design System

### Color Palette

- **Primary**: #3D3BFF (Fillora Blue)
- **Secondary**: #4E9FFF (Vibrant Blue)
- **Accent**: #B5AFFF (Soft Purple)
- **Success**: #22C55E
- **Warning**: #F59E0B
- **Error**: #EF4444

### Typography

- **Headings**: Tailwind's default font stack with medium weight
- **Body**: 14px base font size with 1.5 line height
- **Labels**: Medium font weight for form labels

### Components

- **Glass Effects**: Backdrop blur with transparency
- **3D Shadows**: Multi-layered shadows for depth
- **Smooth Animations**: CSS transitions and keyframe animations
- **Responsive Design**: Mobile-first approach

## 🔐 Security Features

### Authentication

- Supabase Auth with JWT tokens
- Email confirmation (auto-confirmed in development)
- Session management with automatic refresh

### Authorization

- Row Level Security (RLS) policies
- User-specific data access
- Premium feature access control
- Trial period enforcement

### Data Protection

- Encrypted data transmission (HTTPS)
- Secure password hashing
- Input validation and sanitization
- CORS protection

## 📈 Performance Optimizations

### Frontend

- Component-based architecture
- Lazy loading for routes
- Image optimization
- CSS-in-JS with Tailwind
- Minimal bundle size

### Backend

- Database indexing for quick queries
- Connection pooling
- Edge function deployment
- Caching strategies
- Error handling and logging

## 🚀 Deployment

### Frontend Deployment

- Compatible with Vercel, Netlify, or any static hosting
- Environment variables for production
- Build optimization with minification

### Backend Deployment

- Supabase Edge Functions (automatic)
- Database migrations handled via SQL
- Environment-specific configurations

## 📞 Support & Documentation

### Help Center

- Comprehensive user guides
- Video tutorials
- FAQ section
- Feature documentation

### Developer Resources

- API documentation
- Code examples
- Integration guides
- Troubleshooting tips

## 🗺 Roadmap

### Phase 1 (Current)

- ✅ Core authentication and user management
- ✅ Profile management system
- ✅ Basic job application tracking
- ✅ Dashboard with analytics

### Phase 2 (Next)

- [ ] Advanced automation features
- [ ] AI-powered job matching
- [ ] Enhanced document builder
- [ ] Mobile app companion

### Phase 3 (Future)

- [ ] Chrome extension integration
- [ ] Third-party job board APIs
- [ ] Advanced analytics and reporting
- [ ] Team/enterprise features

## 📄 License

This project is proprietary software. All rights reserved.

## 🤝 Contributing

This is a private project. For internal development guidelines, please refer to the internal documentation.

---

**Fillora** - Accelerate your career with AI-powered job search automation.