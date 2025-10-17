#!/usr/bin/env python3
"""
Backend API Testing for Qara'a Quran Learning App
Tests all backend endpoints for bookmarks and user preferences
"""

import requests
import json
import sys
from datetime import datetime

# Backend URL from frontend .env
BACKEND_URL = "https://digital-quran-12.preview.emergentagent.com/api"

def test_root_endpoint():
    """Test GET /api/ - Root endpoint"""
    print("\n=== Testing Root Endpoint ===")
    try:
        response = requests.get(f"{BACKEND_URL}/")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            if "message" in data and "Qara'a" in data["message"]:
                print("✅ Root endpoint working correctly")
                return True
            else:
                print("❌ Root endpoint response format incorrect")
                return False
        else:
            print(f"❌ Root endpoint failed with status {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Root endpoint error: {str(e)}")
        return False

def test_get_preferences():
    """Test GET /api/preferences - Get user preferences"""
    print("\n=== Testing Get Preferences ===")
    try:
        response = requests.get(f"{BACKEND_URL}/preferences")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            required_fields = ["id", "user_id", "prayer_notifications_enabled"]
            if all(field in data for field in required_fields):
                print("✅ Get preferences working correctly")
                return True, data
            else:
                print("❌ Get preferences response missing required fields")
                return False, None
        else:
            print(f"❌ Get preferences failed with status {response.status_code}")
            return False, None
    except Exception as e:
        print(f"❌ Get preferences error: {str(e)}")
        return False, None

def test_update_preferences():
    """Test PUT /api/preferences - Update user preferences"""
    print("\n=== Testing Update Preferences ===")
    
    # Test data as specified in the review request
    test_data = {
        "last_read_surah": 2,
        "last_read_ayah": 10,
        "location": "Mecca, Saudi Arabia"
    }
    
    try:
        response = requests.put(
            f"{BACKEND_URL}/preferences",
            json=test_data,
            headers={"Content-Type": "application/json"}
        )
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            # Verify the updated data
            if (data.get("last_read_surah") == 2 and 
                data.get("last_read_ayah") == 10 and 
                data.get("location") == "Mecca, Saudi Arabia"):
                print("✅ Update preferences working correctly")
                return True
            else:
                print("❌ Update preferences data not saved correctly")
                return False
        else:
            print(f"❌ Update preferences failed with status {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Update preferences error: {str(e)}")
        return False

def test_create_bookmark():
    """Test POST /api/bookmarks - Create a bookmark"""
    print("\n=== Testing Create Bookmark ===")
    
    # Test data as specified in the review request
    test_data = {
        "surah_number": 1,
        "surah_name": "Al-Fatihah",
        "ayah_number": 5
    }
    
    try:
        response = requests.post(
            f"{BACKEND_URL}/bookmarks",
            json=test_data,
            headers={"Content-Type": "application/json"}
        )
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            # Verify the created bookmark
            if (data.get("surah_number") == 1 and 
                data.get("surah_name") == "Al-Fatihah" and 
                data.get("ayah_number") == 5 and
                "id" in data):
                print("✅ Create bookmark working correctly")
                return True, data["id"]
            else:
                print("❌ Create bookmark response format incorrect")
                return False, None
        else:
            print(f"❌ Create bookmark failed with status {response.status_code}")
            return False, None
    except Exception as e:
        print(f"❌ Create bookmark error: {str(e)}")
        return False, None

def test_get_bookmarks():
    """Test GET /api/bookmarks - Get all bookmarks"""
    print("\n=== Testing Get Bookmarks ===")
    try:
        response = requests.get(f"{BACKEND_URL}/bookmarks")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            if isinstance(data, list):
                print(f"✅ Get bookmarks working correctly - Found {len(data)} bookmarks")
                return True
            else:
                print("❌ Get bookmarks should return a list")
                return False
        else:
            print(f"❌ Get bookmarks failed with status {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Get bookmarks error: {str(e)}")
        return False

def test_delete_bookmark(bookmark_id):
    """Test DELETE /api/bookmarks/{bookmark_id} - Delete a bookmark"""
    print(f"\n=== Testing Delete Bookmark (ID: {bookmark_id}) ===")
    
    if not bookmark_id:
        print("❌ No bookmark ID provided for deletion test")
        return False
    
    try:
        response = requests.delete(f"{BACKEND_URL}/bookmarks/{bookmark_id}")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            if "message" in data and "deleted" in data["message"].lower():
                print("✅ Delete bookmark working correctly")
                return True
            else:
                print("❌ Delete bookmark response format incorrect")
                return False
        else:
            print(f"❌ Delete bookmark failed with status {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Delete bookmark error: {str(e)}")
        return False

def main():
    """Run all backend API tests"""
    print("🚀 Starting Qara'a Backend API Tests")
    print(f"Backend URL: {BACKEND_URL}")
    
    results = {}
    
    # Test 1: Root endpoint
    results['root'] = test_root_endpoint()
    
    # Test 2: Get preferences (creates default if not exists)
    results['get_preferences'], _ = test_get_preferences()
    
    # Test 3: Update preferences
    results['update_preferences'] = test_update_preferences()
    
    # Test 4: Create bookmark
    results['create_bookmark'], bookmark_id = test_create_bookmark()
    
    # Test 5: Get bookmarks
    results['get_bookmarks'] = test_get_bookmarks()
    
    # Test 6: Delete bookmark (using ID from created bookmark)
    results['delete_bookmark'] = test_delete_bookmark(bookmark_id)
    
    # Summary
    print("\n" + "="*50)
    print("📊 TEST RESULTS SUMMARY")
    print("="*50)
    
    passed = 0
    total = len(results)
    
    for test_name, result in results.items():
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{test_name.replace('_', ' ').title()}: {status}")
        if result:
            passed += 1
    
    print(f"\nOverall: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All backend API tests passed!")
        return True
    else:
        print("⚠️  Some backend API tests failed!")
        return False

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)