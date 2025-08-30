#!/bin/bash

echo "🚀 Fillora Backend Deployment Script"
echo "======================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Project configuration
PROJECT_REF="vgchgkihaxvzgzffgjau"
FUNCTION_NAME="server"
SUPABASE_URL="https://vgchgkihaxvzgzffgjau.supabase.co"

echo -e "${BLUE}Project ID: ${PROJECT_REF}${NC}"
echo -e "${BLUE}Function Name: ${FUNCTION_NAME}${NC}"
echo -e "${BLUE}Supabase URL: ${SUPABASE_URL}${NC}"
echo ""

# Check if Supabase CLI is installed
echo -e "${YELLOW}Checking Supabase CLI...${NC}"
if ! command -v supabase &> /dev/null; then
    echo -e "${RED}❌ Supabase CLI is not installed${NC}"
    echo -e "${YELLOW}📦 Installing Supabase CLI...${NC}"
    npm install -g supabase
    if [ $? -ne 0 ]; then
        echo -e "${RED}❌ Failed to install Supabase CLI${NC}"
        exit 1
    fi
fi

echo -e "${GREEN}✅ Supabase CLI is available${NC}"

# Check if user is logged in
echo -e "${YELLOW}Checking authentication...${NC}"
supabase projects list > /dev/null 2>&1
if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Not logged in to Supabase${NC}"
    echo -e "${YELLOW}🔑 Please log in to Supabase:${NC}"
    supabase login
    if [ $? -ne 0 ]; then
        echo -e "${RED}❌ Login failed${NC}"
        exit 1
    fi
fi

echo -e "${GREEN}✅ Authentication verified${NC}"

# Check if project is linked
echo -e "${YELLOW}Checking project link...${NC}"
if [ ! -f ".supabase/config.toml" ]; then
    echo -e "${YELLOW}🔗 Linking to project...${NC}"
    supabase link --project-ref $PROJECT_REF
    if [ $? -ne 0 ]; then
        echo -e "${RED}❌ Failed to link project${NC}"
        exit 1
    fi
else
    echo -e "${GREEN}✅ Project already linked${NC}"
fi

# Verify the function files exist
echo -e "${YELLOW}Verifying function files...${NC}"
if [ ! -f "supabase/functions/${FUNCTION_NAME}/index.tsx" ]; then
    echo -e "${RED}❌ Function file not found: supabase/functions/${FUNCTION_NAME}/index.tsx${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Function files verified${NC}"

# Deploy the function
echo -e "${YELLOW}🚀 Deploying Edge Function...${NC}"
echo -e "${BLUE}Running: supabase functions deploy ${FUNCTION_NAME} --project-ref ${PROJECT_REF}${NC}"

supabase functions deploy $FUNCTION_NAME --project-ref $PROJECT_REF

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Edge Function deployed successfully!${NC}"
else
    echo -e "${RED}❌ Edge Function deployment failed${NC}"
    echo -e "${YELLOW}💡 Common solutions:${NC}"
    echo -e "  • Check your function code for syntax errors"
    echo -e "  • Ensure you're using Deno-compatible imports"
    echo -e "  • Verify your Supabase project permissions"
    exit 1
fi

# Test the deployment
echo -e "${YELLOW}🧪 Testing deployment...${NC}"
HEALTH_URL="${SUPABASE_URL}/functions/v1/make-server-7eedd34f/health"
echo -e "${BLUE}Testing: ${HEALTH_URL}${NC}"

HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" "$HEALTH_URL")

if [ "$HTTP_STATUS" = "200" ]; then
    echo -e "${GREEN}✅ Health check passed! Backend is responding${NC}"
elif [ "$HTTP_STATUS" = "401" ]; then
    echo -e "${YELLOW}⚠️  Got 401 - This is expected, authentication is required${NC}"
    echo -e "${GREEN}✅ Edge Function is deployed and accessible${NC}"
elif [ -z "$HTTP_STATUS" ]; then
    echo -e "${RED}❌ No response from health endpoint${NC}"
    echo -e "${YELLOW}💡 The function may still be starting up. Wait a few minutes and try again.${NC}"
else
    echo -e "${RED}❌ Health check failed with status: ${HTTP_STATUS}${NC}"
fi

# Set environment secrets
echo -e "${YELLOW}🔐 Setting up environment secrets...${NC}"
echo -e "${BLUE}Note: You may need to set these secrets manually in the Supabase dashboard:${NC}"
echo -e "  • SUPABASE_URL = ${SUPABASE_URL}"
echo -e "  • SUPABASE_SERVICE_ROLE_KEY = [Your service role key from dashboard]"
echo -e "  • SUPABASE_ANON_KEY = [Your anon key from dashboard]"

# Final instructions
echo ""
echo -e "${GREEN}🎉 Deployment completed!${NC}"
echo ""
echo -e "${BLUE}Next steps:${NC}"
echo -e "1. Visit the Supabase dashboard: https://supabase.com/dashboard/project/${PROJECT_REF}"
echo -e "2. Go to Settings > API to get your service role key"
echo -e "3. Go to Settings > Edge Functions to set environment variables"
echo -e "4. Test the function: ${HEALTH_URL}"
echo ""
echo -e "${YELLOW}Available endpoints:${NC}"
echo -e "  • ${SUPABASE_URL}/functions/v1/make-server-7eedd34f/health"
echo -e "  • ${SUPABASE_URL}/functions/v1/make-server-7eedd34f/init-database"
echo -e "  • ${SUPABASE_URL}/functions/v1/make-server-7eedd34f/pricing/plans"
echo -e "  • ${SUPABASE_URL}/functions/v1/make-server-7eedd34f/diagnostics"
echo ""
echo -e "${GREEN}Happy coding! 🚀${NC}"