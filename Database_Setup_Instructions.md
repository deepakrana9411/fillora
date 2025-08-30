# Fillora Database Setup Instructions

## Manual Database Schema Creation

Since Supabase Edge Functions have limitations on direct SQL execution, the database schema needs to be created manually through the Supabase Dashboard. Follow these steps:

### 1. Access Supabase Dashboard
1. Go to [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. Select your Fillora project
3. Navigate to "SQL Editor" in the left sidebar

### 2. Execute Schema SQL

Copy and paste the following SQL commands into the SQL Editor and execute them:

```sql
-- Create users_profiles table to extend auth.users
CREATE TABLE IF NOT EXISTS users_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  subscription_type TEXT DEFAULT 'free' CHECK (subscription_type IN ('free', 'premium')),
  trial_ends_at TIMESTAMPTZ,
  is_trial_active BOOLEAN DEFAULT true,
  has_completed_onboarding BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create personal_info table
CREATE TABLE IF NOT EXISTS personal_info (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  email TEXT,
  phone TEXT,
  location TEXT,
  website TEXT,
  linkedin TEXT,
  github TEXT,
  bio TEXT,
  gender TEXT,
  custom_gender TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Create professional_info table
CREATE TABLE IF NOT EXISTS professional_info (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  current_title TEXT,
  experience_level TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Create skills table
CREATE TABLE IF NOT EXISTS skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  skill_name TEXT NOT NULL,
  proficiency_level TEXT DEFAULT 'intermediate',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create education table
CREATE TABLE IF NOT EXISTS education (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  degree TEXT NOT NULL,
  institution TEXT NOT NULL,
  graduation_year TEXT,
  gpa TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create work_experience table
CREATE TABLE IF NOT EXISTS work_experience (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  job_title TEXT NOT NULL,
  company TEXT NOT NULL,
  location TEXT,
  start_date DATE,
  end_date DATE,
  is_current BOOLEAN DEFAULT false,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create certifications table
CREATE TABLE IF NOT EXISTS certifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  issuer TEXT NOT NULL,
  issue_date DATE,
  expiry_date DATE,
  credential_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create languages table
CREATE TABLE IF NOT EXISTS languages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  language TEXT NOT NULL,
  proficiency TEXT NOT NULL CHECK (proficiency IN ('basic', 'intermediate', 'advanced', 'native')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create job_preferences table
CREATE TABLE IF NOT EXISTS job_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  preferred_roles JSONB DEFAULT '[]',
  preferred_locations JSONB DEFAULT '[]',
  job_types JSONB DEFAULT '[]',
  work_arrangements JSONB DEFAULT '[]',
  salary_range_min INTEGER,
  salary_range_max INTEGER,
  preferred_industries JSONB DEFAULT '[]',
  company_sizes JSONB DEFAULT '[]',
  automation_enabled BOOLEAN DEFAULT false,
  daily_application_limit INTEGER DEFAULT 10,
  schedule_days JSONB DEFAULT '[]',
  schedule_times JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Create job_applications table
CREATE TABLE IF NOT EXISTS job_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  job_title TEXT NOT NULL,
  company TEXT NOT NULL,
  location TEXT,
  salary TEXT,
  job_url TEXT,
  status TEXT DEFAULT 'applied' CHECK (status IN ('applied', 'pending', 'interview', 'rejected', 'offer', 'accepted')),
  application_date TIMESTAMPTZ DEFAULT NOW(),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create documents table
CREATE TABLE IF NOT EXISTS documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  document_type TEXT NOT NULL CHECK (document_type IN ('resume', 'cover_letter', 'portfolio')),
  file_name TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_size INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create profile_settings table
CREATE TABLE IF NOT EXISTS profile_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  visibility TEXT DEFAULT 'public' CHECK (visibility IN ('public', 'limited', 'private')),
  job_alerts BOOLEAN DEFAULT true,
  newsletter BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Create automation_logs table
CREATE TABLE IF NOT EXISTS automation_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  action_type TEXT NOT NULL,
  target_company TEXT,
  target_job TEXT,
  status TEXT NOT NULL,
  details JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 3. Create Indexes

Execute this SQL to create performance indexes:

```sql
-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_personal_info_user_id ON personal_info(user_id);
CREATE INDEX IF NOT EXISTS idx_professional_info_user_id ON professional_info(user_id);
CREATE INDEX IF NOT EXISTS idx_skills_user_id ON skills(user_id);
CREATE INDEX IF NOT EXISTS idx_education_user_id ON education(user_id);
CREATE INDEX IF NOT EXISTS idx_work_experience_user_id ON work_experience(user_id);
CREATE INDEX IF NOT EXISTS idx_certifications_user_id ON certifications(user_id);
CREATE INDEX IF NOT EXISTS idx_languages_user_id ON languages(user_id);
CREATE INDEX IF NOT EXISTS idx_job_preferences_user_id ON job_preferences(user_id);
CREATE INDEX IF NOT EXISTS idx_job_applications_user_id ON job_applications(user_id);
CREATE INDEX IF NOT EXISTS idx_job_applications_status ON job_applications(status);
CREATE INDEX IF NOT EXISTS idx_documents_user_id ON documents(user_id);
CREATE INDEX IF NOT EXISTS idx_profile_settings_user_id ON profile_settings(user_id);
CREATE INDEX IF NOT EXISTS idx_automation_logs_user_id ON automation_logs(user_id);
```

### 4. Create Update Triggers

Execute this SQL to create automatic timestamp updates:

```sql
-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for all tables with updated_at
CREATE TRIGGER update_users_profiles_updated_at 
  BEFORE UPDATE ON users_profiles 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_personal_info_updated_at 
  BEFORE UPDATE ON personal_info 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_professional_info_updated_at 
  BEFORE UPDATE ON professional_info 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_education_updated_at 
  BEFORE UPDATE ON education 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_work_experience_updated_at 
  BEFORE UPDATE ON work_experience 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_certifications_updated_at 
  BEFORE UPDATE ON certifications 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_job_preferences_updated_at 
  BEFORE UPDATE ON job_preferences 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_job_applications_updated_at 
  BEFORE UPDATE ON job_applications 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_documents_updated_at 
  BEFORE UPDATE ON documents 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_profile_settings_updated_at 
  BEFORE UPDATE ON profile_settings 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### 5. Set Row Level Security (RLS)

Execute this SQL to enable Row Level Security:

```sql
-- Enable RLS on all tables
ALTER TABLE users_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE personal_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE professional_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE education ENABLE ROW LEVEL SECURITY;
ALTER TABLE work_experience ENABLE ROW LEVEL SECURITY;
ALTER TABLE certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE languages ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE profile_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE automation_logs ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for user data access
CREATE POLICY "Users can view own profile" ON users_profiles
  FOR ALL USING (auth.uid() = id);

CREATE POLICY "Users can manage own personal info" ON personal_info
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own professional info" ON professional_info
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own skills" ON skills
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own education" ON education
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own work experience" ON work_experience
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own certifications" ON certifications
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own languages" ON languages
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own job preferences" ON job_preferences
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own job applications" ON job_applications
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own documents" ON documents
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own profile settings" ON profile_settings
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view own automation logs" ON automation_logs
  FOR SELECT USING (auth.uid() = user_id);
```

### 6. Verification

After executing all the SQL commands, verify the setup by:

1. Go to "Table Editor" in Supabase Dashboard
2. Confirm all 13 tables are created:
   - users_profiles
   - personal_info
   - professional_info
   - skills
   - education
   - work_experience
   - certifications
   - languages
   - job_preferences
   - job_applications
   - documents
   - profile_settings
   - automation_logs

3. Check that RLS is enabled on all tables
4. Verify that indexes and triggers are created

### 7. Environment Variables

Make sure your environment variables are set:
- `SUPABASE_URL`: Your Supabase project URL
- `SUPABASE_SERVICE_ROLE_KEY`: Your service role key (for backend)
- `SUPABASE_ANON_KEY`: Your anonymous key (for frontend)

## Testing the Setup

Once the database is set up, test the integration by:

1. **Sign up a new user** - This should create entries in `auth.users` and `users_profiles`
2. **Complete onboarding** - This should populate profile data across multiple tables
3. **View ProfileVault** - Should load and display user data correctly
4. **Save profile changes** - Should update database tables properly

## Troubleshooting

### Common Issues:

1. **"relation does not exist" errors**: Make sure all tables were created successfully
2. **RLS policy errors**: Verify that RLS policies are created and enabled
3. **Permission errors**: Ensure service role key has proper permissions
4. **Connection errors**: Check that environment variables are correctly set

### Debug Steps:

1. Check Supabase logs in Dashboard > Logs
2. Verify table structure in Table Editor
3. Test API endpoints individually
4. Check browser console for frontend errors
5. Monitor Edge Function logs for backend issues

## Next Steps

After database setup is complete:
1. The application should work end-to-end
2. Users can sign up, complete onboarding, and manage profiles
3. All data persists in Supabase PostgreSQL database
4. Authentication and authorization work properly
5. Real-time features can be enabled as needed