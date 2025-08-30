# FILLORA APPLICATION - COMPLETE FORM ANALYSIS & DATABASE SCHEMA

## 1. FORM FIELD ANALYSIS

### **A. SignUpScreen Form**
- **Form Name**: User Registration
- **Fields**:
  - `fullName`: TEXT (required) - "Full Name"
  - `email`: TEXT (required) - "Email Address" 
  - `password`: TEXT (required) - "Password" (min 8 chars)
  - `confirmPassword`: TEXT (required) - "Confirm Password"
  - `acceptTerms`: BOOLEAN (required) - Terms acceptance checkbox

### **B. OnboardingProfile Form**
- **Form Name**: Profile Setup (3 steps)
- **Step 0 - Basic Information**:
  - `fullName`: TEXT (required) - "Full Name"
  - `location`: TEXT (optional) - "Location (City, State/Country)"
  - `selectedGender`: TEXT (optional) - "Gender"
    - Options: 'male', 'female', 'non-binary', 'prefer-not-to-say', 'custom'
  - `customGender`: TEXT (conditional) - Custom gender input
  - `bio`: TEXT (optional) - "Professional Bio" (textarea, 4 rows)

- **Step 1 - Professional Details**:
  - `currentTitle`: TEXT (required) - "Current Job Title"
  - `experience`: TEXT (required) - "Experience Level"
    - Options: 'entry' (Entry Level 0-2 years), 'mid' (Mid Level 3-5 years), 'senior' (Senior Level 6-10 years), 'lead' (Lead/Principal 10+ years), 'executive' (Executive/C-Level)

- **Step 2 - Skills & Experience**:
  - `skills`: TEXT[] (required, min 3) - Array of skill names

### **C. OnboardingPreferences Form**
- **Form Name**: Job Preferences Setup (3 steps)
- **Step 0 - Job Preferences**:
  - `jobTitles`: TEXT[] (required, min 1) - Array of job titles
  - `industries`: TEXT[] (optional) - Industry checkboxes
    - Options: 'Technology', 'Healthcare', 'Finance', 'Education', 'Marketing', 'Sales', 'Manufacturing', 'Retail', 'Consulting', 'Media', 'Non-profit', 'Government'

- **Step 1 - Work Preferences**:
  - `jobTypes`: TEXT[] (required, min 1) - Job type checkboxes
    - Options: 'Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'
  - `workArrangement`: TEXT[] (required, min 1) - Work arrangement checkboxes
    - Options: 'Remote', 'Hybrid', 'On-site', 'Flexible'

- **Step 2 - Salary & Location**:
  - `locations`: TEXT[] (required, min 1) - Array of preferred locations
  - `salaryRange.min`: INTEGER - Minimum salary
  - `salaryRange.max`: INTEGER - Maximum salary
  - `salaryRange.currency`: TEXT - Currency selection
    - Options: 'USD', 'EUR', 'GBP', 'CAD', 'INR'

### **D. ProfileVault - PersonalInfoTab**
- **Form Name**: Personal Information
- **Fields**:
  - `fullName`: TEXT (required) - "Full Name"
  - `email`: TEXT (required) - "Email Address"
  - `phone`: TEXT (optional) - "Phone Number"
  - `location`: TEXT (optional) - "Location"
  - `website`: TEXT (optional) - "Website/Portfolio" (URL)
  - `linkedin`: TEXT (optional) - "LinkedIn Profile" (URL)
  - `github`: TEXT (optional) - "GitHub Profile" (URL)
  - `gender`: TEXT (optional) - "Gender" (select dropdown)
  - `bio`: TEXT (optional) - "Professional Bio" (textarea)

### **E. ProfileVault - EducationTab**
- **Form Name**: Education Background (Dynamic list)
- **Fields per Education Entry**:
  - `degree`: TEXT - "Degree (e.g., Bachelor of Science)"
  - `institution`: TEXT - "Institution Name"
  - `graduation_year`: TEXT - "Graduation Year (e.g., 2023)"
  - `gpa`: TEXT (optional) - "GPA (optional)"

### **F. ProfileVault - SkillsMoreTab**
- **Form Name**: Certifications & Languages (2 sections)
- **Certifications Section** (Dynamic list):
  - `name`: TEXT - "Certification Name"
  - `issuer`: TEXT - "Issuing Organization"
  - `issue_date`: TEXT - "Issue Date (e.g., Jan 2023)"
  - `credential_url`: TEXT (optional) - "Credential URL (optional)"

- **Languages Section** (Dynamic list):
  - `language`: TEXT - "Language (e.g., Spanish, French)"
  - `proficiency`: TEXT - "Proficiency Level"
    - Options: 'Native', 'Fluent', 'Conversational', 'Basic'

### **G. JobPreferences Form**
- **Form Name**: Job Search Preferences (4 tabs)
- **Job Criteria Tab**:
  - `jobTitles`: TEXT[] (required) - Array of job titles
  - `locations`: TEXT[] (required) - Array of preferred locations
  - `salaryMin`: INTEGER - Minimum salary
  - `salaryMax`: INTEGER - Maximum salary
  - `salaryCurrency`: TEXT - Currency
  - `jobTypes`: TEXT[] - Job type checkboxes
  - `workArrangements`: TEXT[] - Work arrangement checkboxes
  - `industries`: TEXT[] - Industry checkboxes
  - `experienceLevel`: TEXT - Experience level dropdown

- **Automation Tab**:
  - `autoApply`: BOOLEAN - "Enable automatic job applications"
  - `dailyLimit`: INTEGER - Daily application limit (slider, 1-50)
  - `requiresReview`: BOOLEAN - "Require manual review before applying"
  - `customCoverLetter`: BOOLEAN - "Generate custom cover letters"

- **Advanced Tab**:
  - `blacklistedCompanies`: TEXT[] - Array of companies to avoid
  - `preferredCompanies`: TEXT[] - Array of preferred companies
  - `enableSmartMatching`: BOOLEAN - "Enable AI smart matching"
  - `matchThreshold`: INTEGER - Match threshold percentage (slider, 0-100)

- **Schedule Tab**:
  - `schedulingEnabled`: BOOLEAN - "Enable scheduled applications"
  - `scheduleTime`: TEXT - Time of day (time picker)
  - `scheduleDays`: TEXT[] - Days of week checkboxes
    - Options: 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'
  - `scheduleFrequency`: TEXT - Frequency dropdown ('weekdays')

### **H. CVBuilder Form**
- **Form Name**: CV Builder (5 tabs)
- **Templates Tab**:
  - `selectedTemplate`: TEXT - Template selection
    - Options: 'modern', 'classic', 'creative', 'minimal', 'academic', 'startup'

- **Content Tab**:
  - `personalInfo.name`: TEXT (required) - "Full Name"
  - `personalInfo.email`: TEXT (required) - "Email"
  - `personalInfo.phone`: TEXT - "Phone"
  - `personalInfo.location`: TEXT - "Location"
  - `personalInfo.website`: TEXT - "Website"
  - `personalInfo.summary`: TEXT - "Professional Summary" (textarea)

### **I. ApplicationTracker Form**
- **Form Name**: Job Application Tracking
- **Application Fields**:
  - `company`: TEXT (required) - Company name
  - `position`: TEXT (required) - Job position
  - `location`: TEXT - Job location
  - `appliedDate`: DATE - Application date
  - `status`: TEXT - Application status
    - Options: 'applied', 'screening', 'interview', 'offer', 'rejected', 'withdrawn'
  - `platform`: TEXT - Application platform
  - `salary`: TEXT (optional) - Salary range
  - `notes`: TEXT (optional) - Application notes
  - `nextStep`: TEXT (optional) - Next action step
  - `nextStepDate`: DATE (optional) - Next step date

## 2. COMPLETE DATABASE SCHEMA

### **TABLE: user_profiles** (Primary user information)
```sql
CREATE TABLE user_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
    email TEXT NOT NULL,
    full_name TEXT NOT NULL,
    phone TEXT,
    location TEXT,
    bio TEXT,
    website TEXT,
    linkedin_url TEXT,
    github_url TEXT,
    profile_picture_url TEXT,
    current_title TEXT,
    experience_level TEXT CHECK (experience_level IN ('entry', 'mid', 'senior', 'lead', 'executive')),
    skills TEXT[], -- Array of skills from onboarding
    gender TEXT,
    timezone TEXT,
    preferred_language TEXT DEFAULT 'en',
    subscription_type TEXT DEFAULT 'free' CHECK (subscription_type IN ('free', 'professional', 'enterprise')),
    trial_ends_at TIMESTAMP WITH TIME ZONE,
    is_trial_active BOOLEAN DEFAULT true,
    has_completed_onboarding BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### **TABLE: education** (Educational background)
```sql
CREATE TABLE education (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    degree TEXT,
    institution TEXT,
    graduation_year TEXT,
    gpa TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### **TABLE: certifications** (Professional certifications)
```sql
CREATE TABLE certifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    issuer TEXT NOT NULL,
    issue_date TEXT,
    credential_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### **TABLE: languages** (Language skills)
```sql
CREATE TABLE languages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    language TEXT NOT NULL,
    proficiency_level TEXT CHECK (proficiency_level IN ('Basic', 'Conversational', 'Fluent', 'Native')) DEFAULT 'Conversational',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, language)
);
```

### **TABLE: job_preferences** (Job search criteria)
```sql
CREATE TABLE job_preferences (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
    job_titles TEXT[] NOT NULL, -- Array of preferred job titles
    locations TEXT[] NOT NULL, -- Array of preferred locations
    salary_min INTEGER DEFAULT 50000,
    salary_max INTEGER DEFAULT 120000,
    salary_currency TEXT DEFAULT 'USD' CHECK (salary_currency IN ('USD', 'EUR', 'GBP', 'CAD', 'INR')),
    job_types TEXT[], -- Array: Full-time, Part-time, Contract, Freelance, Internship
    work_arrangements TEXT[], -- Array: Remote, Hybrid, On-site, Flexible
    industries TEXT[], -- Array of industry preferences
    experience_level TEXT CHECK (experience_level IN ('entry', 'mid', 'senior', 'lead', 'executive')),
    
    -- Automation settings
    auto_apply BOOLEAN DEFAULT false,
    daily_limit INTEGER DEFAULT 10 CHECK (daily_limit >= 1 AND daily_limit <= 50),
    requires_review BOOLEAN DEFAULT true,
    custom_cover_letter BOOLEAN DEFAULT true,
    
    -- Advanced preferences
    blacklisted_companies TEXT[],
    preferred_companies TEXT[],
    enable_smart_matching BOOLEAN DEFAULT true,
    match_threshold INTEGER DEFAULT 75 CHECK (match_threshold >= 0 AND match_threshold <= 100),
    
    -- Scheduling
    scheduling_enabled BOOLEAN DEFAULT false,
    schedule_time TEXT DEFAULT '09:00',
    schedule_days TEXT[], -- Array: monday, tuesday, etc.
    schedule_frequency TEXT DEFAULT 'weekdays',
    
    -- Tracking fields
    automation_started BOOLEAN DEFAULT false,
    total_applications INTEGER DEFAULT 0,
    applications_this_week INTEGER DEFAULT 0,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### **TABLE: job_applications** (Application tracking)
```sql
CREATE TABLE job_applications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    company_name TEXT NOT NULL,
    job_title TEXT NOT NULL,
    job_location TEXT,
    application_date DATE DEFAULT CURRENT_DATE,
    application_status TEXT DEFAULT 'applied' CHECK (application_status IN (
        'applied', 'screening', 'interview', 'offer', 'rejected', 'withdrawn'
    )),
    application_platform TEXT, -- LinkedIn, Indeed, Glassdoor, etc.
    salary_range TEXT,
    notes TEXT,
    next_step TEXT,
    next_step_date DATE,
    job_url TEXT,
    cover_letter_used UUID, -- Reference to cover letter
    cv_version_used UUID, -- Reference to CV version
    is_automated BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### **TABLE: cv_templates** (Resume/CV storage)
```sql
CREATE TABLE cv_templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    template_name TEXT NOT NULL,
    template_type TEXT DEFAULT 'modern' CHECK (template_type IN ('modern', 'classic', 'creative', 'minimal', 'academic', 'startup')),
    template_data JSONB NOT NULL, -- Store CV structure and content
    personal_info JSONB, -- name, email, phone, location, website, summary
    experience_data JSONB, -- Work experience entries
    education_data JSONB, -- Education entries
    skills_data JSONB, -- Skills information
    projects_data JSONB, -- Project entries
    certifications_data JSONB, -- Certifications
    is_default BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### **TABLE: cover_letter_templates** (Cover letter storage)
```sql
CREATE TABLE cover_letter_templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    template_name TEXT NOT NULL,
    template_content TEXT NOT NULL,
    is_default BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 3. FIELD MAPPINGS & CONSTRAINTS

### **Data Type Mappings**:
- Text inputs → `TEXT`
- Email inputs → `TEXT` (with email validation in app)
- Phone inputs → `TEXT` (flexible formatting)
- Numbers/sliders → `INTEGER`
- Checkboxes → `BOOLEAN`
- Textareas → `TEXT`
- Multi-select → `TEXT[]` (PostgreSQL arrays)
- Dates → `DATE` or `TIMESTAMP WITH TIME ZONE`
- JSON content → `JSONB`

### **Key Constraints**:
- Experience levels: CHECK constraints with exact values from dropdowns
- Salary currency: CHECK constraints for supported currencies
- Language proficiency: CHECK constraints matching frontend options
- Application status: CHECK constraints for workflow states
- Daily limits: CHECK constraints with min/max values from UI sliders
- Match thresholds: CHECK constraints for percentage ranges

### **Array Fields**:
- `skills`, `job_titles`, `locations`, `industries`, `job_types`, `work_arrangements`, `blacklisted_companies`, `preferred_companies`, `schedule_days` all use PostgreSQL arrays for multiple selections

### **Required vs Optional**:
- Required fields have `NOT NULL` constraints
- Optional fields allow NULL values
- Default values provided where UI shows defaults

This schema provides complete coverage of all form fields in the Fillora application with proper data types, constraints, and relationships that match the frontend expectations exactly.