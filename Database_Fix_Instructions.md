# 🔧 Fillora Database Setup Fix

## Problem

The Fillora application is showing the error:
```
Database setup warning: ❌ Failed to create table: Could not find the function public.exec_sql(sql) in the schema cache
```

This error occurs because the backend is trying to use a custom `exec_sql()` function that doesn't exist in your Supabase database by default.

## Root Cause

The Supabase Edge Function in `/supabase/functions/server/index.tsx` was attempting to use:
```javascript
await supabase.rpc('exec_sql', { sql: 'CREATE TABLE...' })
```

But the `public.exec_sql()` function doesn't exist in Supabase databases by default - it's a custom function that would need to be created first.

## Solution

### Step 1: Create Database Tables Manually

1. **Open Supabase Dashboard**
   - Go to https://supabase.com/dashboard/project/vgchgkihaxvzgzffgjau
   - Login to your Supabase account

2. **Navigate to SQL Editor**
   - Click on "SQL Editor" in the left sidebar
   - Click "New query" to create a new SQL script

3. **Run Database Setup Script**
   - Copy the entire content from `/supabase/database-setup.sql`
   - Paste it into the SQL Editor
   - Click "RUN" to execute the script

### Step 2: Verify Setup

After running the SQL script, you should see:
- ✅ pricing_plans table created successfully
- ✅ user_subscriptions table created successfully  
- ✅ payment_transactions table created successfully

### Step 3: Test Connection

1. Return to the Fillora application
2. Click the "Test Connection" button in the system status panel
3. You should now see "✅ Setup Completed!" with a green checkmark

## What the Setup Script Does

The `/supabase/database-setup.sql` script will:

1. **Create Required Tables:**
   - `pricing_plans` - Stores subscription plan details
   - `user_subscriptions` - Tracks user subscription status
   - `payment_transactions` - Records payment history

2. **Set Up Security:**
   - Enables Row Level Security (RLS) on all tables
   - Creates appropriate security policies
   - Ensures users can only access their own data

3. **Insert Default Data:**
   - Adds Free Trial, Professional, and Enterprise pricing plans
   - Sets up proper pricing for USD and INR currencies

4. **Create Helper Functions:**
   - `get_user_subscription()` function for easy subscription lookup
   - Automatic `updated_at` triggers

## Alternative Quick Fix

If you prefer a minimal fix, you can just run this single SQL command in the Supabase SQL Editor:

```sql
-- Quick fix: Create just the pricing_plans table
CREATE TABLE IF NOT EXISTS pricing_plans (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price_usd_monthly DECIMAL(10,2) DEFAULT 0,
  price_usd_yearly DECIMAL(10,2) DEFAULT 0,
  price_inr_monthly DECIMAL(10,2) DEFAULT 0,
  price_inr_yearly DECIMAL(10,2) DEFAULT 0,
  features JSONB DEFAULT '[]',
  is_popular BOOLEAN DEFAULT false,
  max_applications INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable public read access
ALTER TABLE pricing_plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow all users to read pricing plans" ON pricing_plans
  FOR SELECT TO public USING (true);

-- Insert basic plans
INSERT INTO pricing_plans (id, name, description, price_usd_monthly, price_inr_monthly, features, is_popular, max_applications)
VALUES 
  ('free', 'Free Trial', '14 days to explore', 0, 0, '["14-day access", "10 applications"]'::jsonb, false, 10),
  ('professional', 'Professional', 'For active job seekers', 3.99, 29, '["Unlimited applications", "Premium templates"]'::jsonb, true, -1)
ON CONFLICT (id) DO NOTHING;
```

## After Setup

Once the database is properly set up:

1. **Database Status** will show ✅ (green checkmark)
2. **Backend connectivity** will be fully functional
3. **Pricing plans** will load correctly in the Plans page
4. **All backend features** will work as expected

## Troubleshooting

### If you still see errors after setup:

1. **Clear browser cache** and reload the page
2. **Check the browser console** for any remaining errors
3. **Verify tables exist** in Supabase dashboard under "Table Editor"
4. **Run the Test Connection** button again

### If tables already exist:

The setup script uses `CREATE TABLE IF NOT EXISTS` and `ON CONFLICT` clauses, so it's safe to run multiple times without causing errors.

## Technical Details

### Why This Happened

- The original code assumed a custom `exec_sql` function existed
- This function would need to be created manually in Supabase
- Instead of creating a custom function, we use standard SQL DDL
- The backend now checks for table existence before trying to create them

### Code Changes Made

1. **Removed dependency on `exec_sql` function**
2. **Added table existence checking**
3. **Improved error handling and messages**
4. **Added fallback behavior when tables don't exist**

This ensures the application works even if database setup isn't complete, but provides clear guidance on how to fix it.