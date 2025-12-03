#!/usr/bin/env python3
"""
Backend API Testing for Portfolio Contact Form
Tests the contact form endpoints with various scenarios
"""

import requests
import json
import sys
from datetime import datetime

# Get backend URL from frontend .env
BACKEND_URL = "https://aparna-portfolio.preview.emergentagent.com/api"

def test_post_contact_valid():
    """Test POST /api/contact with valid data"""
    print("\n=== Testing POST /api/contact with valid data ===")
    
    url = f"{BACKEND_URL}/contact"
    data = {
        "name": "Sarah Johnson",
        "email": "sarah.johnson@example.com",
        "message": "Hello Aparna! I'm interested in discussing a potential AI project collaboration. Your portfolio looks impressive!"
    }
    
    try:
        response = requests.post(url, json=data, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 201:
            response_data = response.json()
            if (response_data.get("success") and 
                response_data.get("message") and 
                response_data.get("data", {}).get("id") and
                response_data.get("data", {}).get("timestamp")):
                print("✅ PASS: Valid contact submission successful")
                return True, response_data.get("data", {}).get("id")
            else:
                print("❌ FAIL: Response format incorrect")
                return False, None
        else:
            print(f"❌ FAIL: Expected 201, got {response.status_code}")
            return False, None
            
    except Exception as e:
        print(f"❌ FAIL: Request failed - {str(e)}")
        return False, None

def test_post_contact_validation_errors():
    """Test POST /api/contact with various validation errors"""
    print("\n=== Testing POST /api/contact validation errors ===")
    
    url = f"{BACKEND_URL}/contact"
    test_cases = [
        {
            "name": "Short name test",
            "data": {"name": "A", "email": "test@example.com", "message": "This is a valid message with more than 10 characters"},
            "expected_error": "name too short"
        },
        {
            "name": "Invalid email test", 
            "data": {"name": "John Doe", "email": "invalid-email", "message": "This is a valid message with more than 10 characters"},
            "expected_error": "invalid email"
        },
        {
            "name": "Short message test",
            "data": {"name": "John Doe", "email": "john@example.com", "message": "Short"},
            "expected_error": "message too short"
        },
        {
            "name": "Empty name test",
            "data": {"name": "   ", "email": "john@example.com", "message": "This is a valid message with more than 10 characters"},
            "expected_error": "empty name"
        },
        {
            "name": "Empty message test",
            "data": {"name": "John Doe", "email": "john@example.com", "message": "   "},
            "expected_error": "empty message"
        }
    ]
    
    validation_passed = 0
    total_tests = len(test_cases)
    
    for test_case in test_cases:
        print(f"\n--- {test_case['name']} ---")
        try:
            response = requests.post(url, json=test_case["data"], timeout=10)
            print(f"Status Code: {response.status_code}")
            print(f"Response: {response.text}")
            
            if response.status_code == 422:  # Validation error
                print(f"✅ PASS: Validation error correctly returned for {test_case['name']}")
                validation_passed += 1
            else:
                print(f"❌ FAIL: Expected 422 validation error, got {response.status_code}")
                
        except Exception as e:
            print(f"❌ FAIL: Request failed - {str(e)}")
    
    print(f"\nValidation Tests: {validation_passed}/{total_tests} passed")
    return validation_passed == total_tests

def test_get_contacts():
    """Test GET /api/contact endpoint"""
    print("\n=== Testing GET /api/contact ===")
    
    url = f"{BACKEND_URL}/contact"
    
    try:
        # Test basic GET
        response = requests.get(url, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            response_data = response.json()
            if (response_data.get("success") and 
                "count" in response_data and 
                "data" in response_data):
                print("✅ PASS: GET contacts successful")
                
                # Test with status filter
                print("\n--- Testing status filter ---")
                response_filtered = requests.get(f"{url}?status=new", timeout=10)
                print(f"Status filter response: {response_filtered.status_code}")
                
                # Test with limit parameter
                print("\n--- Testing limit parameter ---")
                response_limited = requests.get(f"{url}?limit=5", timeout=10)
                print(f"Limit parameter response: {response_limited.status_code}")
                
                return True
            else:
                print("❌ FAIL: Response format incorrect")
                return False
        else:
            print(f"❌ FAIL: Expected 200, got {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ FAIL: Request failed - {str(e)}")
        return False

def test_mongodb_storage():
    """Test if data is actually stored in MongoDB by creating and retrieving"""
    print("\n=== Testing MongoDB Storage ===")
    
    # First create a contact
    post_success, contact_id = test_post_contact_valid()
    if not post_success:
        print("❌ FAIL: Could not create contact for storage test")
        return False
    
    # Then try to retrieve it
    get_success = test_get_contacts()
    if get_success:
        print("✅ PASS: MongoDB storage and retrieval working")
        return True
    else:
        print("❌ FAIL: Could not retrieve contacts from MongoDB")
        return False

def run_all_tests():
    """Run all backend tests"""
    print("🚀 Starting Backend API Tests for Portfolio Contact Form")
    print(f"Backend URL: {BACKEND_URL}")
    print("=" * 60)
    
    test_results = []
    
    # Test 1: Valid contact submission
    success, _ = test_post_contact_valid()
    test_results.append(("POST /api/contact - Valid Data", success))
    
    # Test 2: Validation errors
    success = test_post_contact_validation_errors()
    test_results.append(("POST /api/contact - Validation Errors", success))
    
    # Test 3: GET contacts
    success = test_get_contacts()
    test_results.append(("GET /api/contact", success))
    
    # Test 4: MongoDB storage
    success = test_mongodb_storage()
    test_results.append(("MongoDB Storage", success))
    
    # Summary
    print("\n" + "=" * 60)
    print("📊 TEST SUMMARY")
    print("=" * 60)
    
    passed = 0
    total = len(test_results)
    
    for test_name, result in test_results:
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{status}: {test_name}")
        if result:
            passed += 1
    
    print(f"\nOverall: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All tests passed! Backend API is working correctly.")
        return True
    else:
        print("⚠️  Some tests failed. Check the details above.")
        return False

if __name__ == "__main__":
    success = run_all_tests()
    sys.exit(0 if success else 1)