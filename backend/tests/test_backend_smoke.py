import unittest

from fastapi.testclient import TestClient

from app.main import app
from app.routers.ai import get_blueprint_store
from app.routers.health import health_check
from app.routers.patients import get_patient_store


class BackendSmokeTests(unittest.TestCase):
    def test_app_creates_routes(self):
        client = TestClient(app)
        response = client.get("/openapi.json")
        self.assertEqual(response.status_code, 200)
        openapi_paths = response.json()["paths"]
        self.assertIn("/api/health", openapi_paths)
        self.assertIn("/api/patients", openapi_paths)
        self.assertIn("/api/ai/blueprint", openapi_paths)

    def test_store_helpers_exist(self):
        self.assertIsInstance(get_patient_store(), dict)
        self.assertIsInstance(get_blueprint_store(), dict)

    def test_health_route_returns_project_name(self):
        client = TestClient(app)
        response = client.get("/api/health")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["status"], "healthy")
        self.assertEqual(response.json()["project"], "Vision-X")

        payload = health_check()
        self.assertEqual(payload.status, "healthy")
        self.assertEqual(payload.project, "Vision-X")


if __name__ == "__main__":
    unittest.main()
