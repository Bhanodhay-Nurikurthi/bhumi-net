#!/usr/bin/env python3
"""
BHUMI-NET Prototype Mock REST API & Static Server
Compatible with Python 3 standard library (zero external dependencies required)
"""

import http.server
import socketserver
import json
import urllib.parse
import os
import hashlib
import time

PORT = 8000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

# Load synthetic data definitions
SAMPLE_LAND_RECORDS = {
    "123/4A": {
        "survey_number": "123/4A",
        "khata_number": "KH-4021",
        "village": "Kondapalli",
        "sub_district": "Ibrahimpatnam",
        "district": "Krishna",
        "state": "Andhra Pradesh",
        "area_acres": 2.45,
        "area_sq_meters": 9914.8,
        "land_type": "Agricultural",
        "soil_type": "Black Cotton Soil",
        "irrigation": "Canal Irrigated (Krishna Delta)",
        "owner_masked": "V. R███████ R██",
        "record_status": "Digitized & Verified",
        "dispute_flag": False,
        "climate_risk": "Medium",
        "valuation": "₹ 94,32,500",
        "last_updated": "2026-08-12"
    },
    "45/2B": {
        "survey_number": "45/2B",
        "khata_number": "KH-1189",
        "village": "Gannavaram",
        "sub_district": "Gannavaram",
        "district": "Krishna",
        "state": "Andhra Pradesh",
        "area_acres": 1.80,
        "area_sq_meters": 7284.3,
        "land_type": "Agricultural (Peri-Urban)",
        "soil_type": "Alluvial Soil",
        "irrigation": "Borewell",
        "owner_masked": "K. S██████ N████",
        "record_status": "Dispute Flagged (Boundary)",
        "dispute_flag": True,
        "climate_risk": "High (Flood Zone)",
        "valuation": "₹ 1,47,60,000",
        "last_updated": "2026-07-24"
    }
}

class BhumiNetHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def do_GET(self):
        parsed_url = urllib.parse.urlparse(self.path)
        path = parsed_url.path
        query = urllib.parse.parse_qs(parsed_url.query)

        # REST API Router
        if path.startswith('/api/'):
            self.handle_api_get(path, query)
        else:
            # Fallback to serving static files (index.html, app.js, data.js, etc.)
            super().do_GET()

    def do_POST(self):
        parsed_url = urllib.parse.urlparse(self.path)
        path = parsed_url.path

        if path.startswith('/api/'):
            content_length = int(self.headers.get('Content-Length', 0))
            post_body = self.rfile.read(content_length).decode('utf-8')
            try:
                payload = json.loads(post_body) if post_body else {}
            except Exception:
                payload = {}
            self.handle_api_post(path, payload)
        else:
            self.send_error(404, "Not Found")

    def handle_api_get(self, path, query):
        if path == '/api/health':
            self.send_json_response(200, {
                "status": "healthy",
                "service": "BHUMI-NET API Gateway",
                "version": "2.6.0-SIH",
                "timestamp": time.time()
            })
            return

        if path.startswith('/api/v1/land-records/'):
            survey_no = urllib.parse.unquote(path.replace('/api/v1/land-records/', '')).strip()
            record = SAMPLE_LAND_RECORDS.get(survey_no, SAMPLE_LAND_RECORDS["123/4A"])
            self.send_json_response(200, {
                "status": "success",
                "query": survey_no,
                "data": record
            })
            return

        if path == '/api/v1/gis/parcels':
            district = query.get('district', ['Krishna'])[0]
            self.send_json_response(200, {
                "status": "success",
                "district": district,
                "type": "FeatureCollection",
                "count": 6,
                "note": "GeoJSON polygon features available"
            })
            return

        if path == '/api/v1/audit/logs':
            self.send_json_response(200, {
                "status": "success",
                "integrity": "verified",
                "hash_algorithm": "SHA-256",
                "total_blocks": 5
            })
            return

        self.send_json_response(404, {"status": "error", "message": f"API endpoint '{path}' not found."})

    def handle_api_post(self, path, payload):
        if path == '/api/v1/policy/simulate':
            district = payload.get('district', 'Krishna')
            interventions = payload.get('interventions', [])
            
            dispute_drop = min(len(interventions) * 6, 32)
            time_drop = min(len(interventions) * 8, 45)
            cost_cr = round(2.5 + len(interventions) * 2.8, 1)

            self.send_json_response(200, {
                "status": "success",
                "district": district,
                "simulated_impact": {
                    "dispute_reduction_pct": dispute_drop,
                    "processing_time_drop_pct": time_drop,
                    "estimated_cost_cr": cost_cr,
                    "timeline_months": 14,
                    "priority": "HIGH" if dispute_drop > 15 else "MEDIUM"
                }
            })
            return

        self.send_json_response(404, {"status": "error", "message": f"POST endpoint '{path}' not found."})

    def send_json_response(self, status_code, data):
        self.send_response(status_code)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
        self.end_headers()
        self.wfile.write(json.dumps(data, indent=2).encode('utf-8'))

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
        self.end_headers()

if __name__ == '__main__':
    print(f"================================================================")
    print(f" BHUMI-NET National Land Governance Platform Prototype Server")
    print(f" Running at: http://localhost:{PORT}")
    print(f" Serving UI: http://localhost:{PORT}/index.html")
    print(f" REST API:   http://localhost:{PORT}/api/health")
    print(f"================================================================")
    with socketserver.TCPServer(("", PORT), BhumiNetHandler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")
