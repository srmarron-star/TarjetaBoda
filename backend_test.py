import requests
import sys
from datetime import datetime

class WeddingInvitationAPITester:
    def __init__(self, base_url="https://directive-buddy.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                if response.content:
                    try:
                        json_response = response.json()
                        print(f"   Response: {json_response}")
                    except:
                        print(f"   Response: {response.text[:200]}")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}")

            return success, response.json() if success and response.content else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_static_files(self):
        """Test static file serving"""
        static_files = [
            "images/imagen-frontal-a4.png",
            "images/imagen-trasera-a4.png", 
            "audio/romantic-bgm.mp3",
            "audio/page-turn.mp3"
        ]
        
        for file_path in static_files:
            success, _ = self.run_test(
                f"Static File: {file_path}",
                "GET",
                file_path,
                200
            )
            if not success:
                print(f"⚠️  Static file {file_path} not accessible")

    def test_api_endpoints(self):
        """Test API endpoints"""
        # Test root endpoint
        self.run_test(
            "API Root",
            "GET", 
            "api/",
            200
        )
        
        # Test status endpoints
        self.run_test(
            "Get Status Checks",
            "GET",
            "api/status", 
            200
        )
        
        # Test create status check
        test_data = {
            "client_name": f"test_wedding_guest_{datetime.now().strftime('%H%M%S')}"
        }
        
        success, response = self.run_test(
            "Create Status Check",
            "POST",
            "api/status",
            200,
            data=test_data
        )
        
        if success and 'id' in response:
            print(f"   Created status check with ID: {response['id']}")

def main():
    # Setup
    tester = WeddingInvitationAPITester()
    
    print("🎭 Testing Wedding Invitation Backend API")
    print("=" * 50)
    
    # Test API endpoints first
    print("\n📡 Testing API Endpoints...")
    tester.test_api_endpoints()
    
    # Test static file serving
    print("\n📁 Testing Static File Serving...")
    tester.test_static_files()
    
    # Print results
    print(f"\n📊 Backend Tests Summary:")
    print(f"   Tests passed: {tester.tests_passed}/{tester.tests_run}")
    
    if tester.tests_passed == tester.tests_run:
        print("✅ All backend tests passed!")
        return 0
    else:
        print("❌ Some backend tests failed")
        return 1

if __name__ == "__main__":
    sys.exit(main())