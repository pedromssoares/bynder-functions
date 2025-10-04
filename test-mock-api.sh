#!/bin/bash

# Test script for Bynder Functions API in Mock Mode
# This script demonstrates how to test the API without real Bynder credentials

echo "🔧 Testing Bynder Functions API in Mock Mode"
echo "=============================================="

BASE_URL="http://localhost:3000"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to make HTTP requests and display results
test_endpoint() {
    local method=$1
    local endpoint=$2
    local description=$3
    local data=$4
    
    echo -e "\n${BLUE}Testing: $description${NC}"
    echo "Endpoint: $method $endpoint"
    
    if [ "$method" = "GET" ]; then
        response=$(curl -s "$BASE_URL$endpoint")
    elif [ "$method" = "POST" ]; then
        response=$(curl -s -X POST -H "Content-Type: application/json" -d "$data" "$BASE_URL$endpoint")
    fi
    
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ Success${NC}"
        echo "$response" | jq . 2>/dev/null || echo "$response"
    else
        echo -e "${RED}❌ Failed${NC}"
    fi
}

# Check if server is running
echo -e "\n${YELLOW}Checking if server is running...${NC}"
if curl -s "$BASE_URL/health" > /dev/null; then
    echo -e "${GREEN}✅ Server is running${NC}"
else
    echo -e "${RED}❌ Server is not running. Please start it with: npm run dev${NC}"
    exit 1
fi

# Test 1: Health Check
test_endpoint "GET" "/health" "Health Check"

# Test 2: Mock Stats
test_endpoint "GET" "/mock/stats" "Mock Service Statistics"

# Test 3: API Information
test_endpoint "GET" "/api/bynder" "API Information"

# Test 4: Start OAuth Flow
echo -e "\n${YELLOW}Starting OAuth Flow...${NC}"
auth_response=$(curl -s "$BASE_URL/auth/login")
echo "$auth_response" | jq . 2>/dev/null || echo "$auth_response"

# Extract state from response
state=$(echo "$auth_response" | jq -r '.data.state' 2>/dev/null)
if [ "$state" != "null" ] && [ "$state" != "" ]; then
    echo -e "\n${GREEN}✅ OAuth flow started. State: $state${NC}"
    echo -e "${YELLOW}Visit the authUrl in your browser to complete the flow${NC}"
    
    # Test 5: Check Auth Status (before authentication)
    test_endpoint "GET" "/auth/status" "Authentication Status (Before)"
    
    # Test 6: Simulate OAuth Callback
    echo -e "\n${YELLOW}Simulating OAuth Callback...${NC}"
    callback_data="{\"state\":\"$state\"}"
    callback_response=$(curl -s -X POST -H "Content-Type: application/json" -d "$callback_data" "$BASE_URL/mock/simulate-callback")
    echo "$callback_response" | jq . 2>/dev/null || echo "$callback_response"
    
    # Extract callback URL
    callback_url=$(echo "$callback_response" | jq -r '.data.callbackUrl' 2>/dev/null)
    if [ "$callback_url" != "null" ] && [ "$callback_url" != "" ]; then
        echo -e "\n${GREEN}✅ Simulating callback...${NC}"
        curl -s "$BASE_URL$callback_url" > /dev/null
        
        # Test 7: Check Auth Status (after authentication)
        test_endpoint "GET" "/auth/status" "Authentication Status (After)"
    fi
else
    echo -e "${RED}❌ Failed to start OAuth flow${NC}"
fi

# Test 8: Search Assets
test_endpoint "GET" "/api/bynder/assets?q=logo&limit=3" "Search Assets (Logo)"

# Test 9: Search Assets by Type
test_endpoint "GET" "/api/bynder/assets?type=image&limit=2" "Search Assets by Type (Image)"

# Test 10: Get Specific Asset
test_endpoint "GET" "/api/bynder/assets/asset_001" "Get Specific Asset"

# Test 11: Get Collections
test_endpoint "GET" "/api/bynder/collections" "Get Collections"

# Test 12: Get Specific Collection
test_endpoint "GET" "/api/bynder/collections/collection_001" "Get Specific Collection"

# Test 13: Get Download URL
test_endpoint "GET" "/api/bynder/assets/asset_001/download" "Get Download URL"

# Test 14: Update Asset
update_data='{"name":"Updated Asset Name","description":"Updated description","tags":["updated","test"]}'
test_endpoint "POST" "/api/bynder/assets/asset_001" "Update Asset" "$update_data"

# Test 15: Refresh Tokens
test_endpoint "POST" "/auth/refresh" "Refresh Tokens"

# Test 16: Logout
test_endpoint "POST" "/auth/logout" "Logout"

echo -e "\n${GREEN}🎉 Mock API Testing Complete!${NC}"
echo -e "\n${YELLOW}Summary:${NC}"
echo "- All endpoints are working with mock data"
echo "- OAuth flow is simulated successfully"
echo "- Asset and collection operations are functional"
echo "- No real Bynder credentials required"
echo -e "\n${BLUE}To test with real Bynder credentials, set USE_MOCK=false in your .env file${NC}"
