-- Insert comprehensive Delhi routes with polylines
INSERT INTO routes (route_number, route_name, start_location, end_location, distance_km, estimated_time_minutes, fare_rs, route_type, polyline_coordinates, stops) VALUES
('DTC-001', 'Connaught Place - ISBT Kashmere Gate', 'Connaught Place', 'ISBT Kashmere Gate', 8.5, 35, 15.00, 'regular', 
'[{"lat": 28.6315, "lng": 77.2167}, {"lat": 28.6329, "lng": 77.2194}, {"lat": 28.6356, "lng": 77.2239}, {"lat": 28.6389, "lng": 77.2294}, {"lat": 28.6421, "lng": 77.2331}, {"lat": 28.6456, "lng": 77.2289}, {"lat": 28.6667, "lng": 77.2310}]',
'["Connaught Place", "Rajiv Chowk Metro", "Barakhamba Road", "Mandi House", "ITO", "Delhi Gate", "ISBT Kashmere Gate"]'),

('DTC-002', 'Red Fort - India Gate', 'Red Fort', 'India Gate', 6.2, 25, 12.00, 'regular',
'[{"lat": 28.6562, "lng": 77.2410}, {"lat": 28.6519, "lng": 77.2315}, {"lat": 28.6289, "lng": 77.2065}, {"lat": 28.6139, "lng": 77.2090}, {"lat": 28.6129, "lng": 77.2295}]',
'["Red Fort", "Chandni Chowk", "New Delhi Railway Station", "Connaught Place", "Rajpath", "India Gate"]'),

('DTC-003', 'Dwarka Sector 21 - Nehru Place', 'Dwarka Sector 21', 'Nehru Place', 28.4, 75, 25.00, 'express',
'[{"lat": 28.5521, "lng": 77.0590}, {"lat": 28.5689, "lng": 77.1025}, {"lat": 28.5956, "lng": 77.1502}, {"lat": 28.6139, "lng": 77.2090}, {"lat": 28.5494, "lng": 77.2500}]',
'["Dwarka Sector 21", "Dwarka Sector 12", "IGI Airport", "Dhaula Kuan", "AIIMS", "Nehru Place"]'),

('DTC-004', 'Rohini Sector 3 - Lajpat Nagar', 'Rohini Sector 3', 'Lajpat Nagar', 32.1, 85, 30.00, 'regular',
'[{"lat": 28.7041, "lng": 77.1025}, {"lat": 28.6667, "lng": 77.2310}, {"lat": 28.6315, "lng": 77.2167}, {"lat": 28.5678, "lng": 77.2431}]',
'["Rohini Sector 3", "Pitampura", "Kashmere Gate", "ITO", "Lajpat Nagar"]'),

('DTC-005', 'Gurgaon - CP Metro', 'Gurgaon Huda City Centre', 'Connaught Place Metro', 35.6, 90, 35.00, 'ac',
'[{"lat": 28.4595, "lng": 77.0266}, {"lat": 28.4817, "lng": 77.0873}, {"lat": 28.5245, "lng": 77.1855}, {"lat": 28.6315, "lng": 77.2167}]',
'["Huda City Centre", "IFFCO Chowk", "MG Road", "Udyog Vihar", "Dhaula Kuan", "Connaught Place"]'),

('AUTO-001', 'Karol Bagh - Paharganj', 'Karol Bagh Metro', 'Paharganj', 3.2, 15, 25.00, 'auto',
'[{"lat": 28.6519, "lng": 77.1909}, {"lat": 28.6441, "lng": 77.2085}, {"lat": 28.6441, "lng": 77.2085}]',
'["Karol Bagh Metro", "Dev Nagar", "Paharganj"]'),

('AUTO-002', 'Chandni Chowk - Jama Masjid', 'Chandni Chowk', 'Jama Masjid', 1.8, 8, 15.00, 'auto',
'[{"lat": 28.6506, "lng": 77.2334}, {"lat": 28.6507, "lng": 77.2334}, {"lat": 28.6508, "lng": 77.2335}]',
'["Chandni Chowk", "Jama Masjid"]'),

('DTC-006', 'Noida City Centre - CP', 'Noida City Centre', 'Connaught Place', 25.3, 60, 28.00, 'express',
'[{"lat": 28.5355, "lng": 77.3910}, {"lat": 28.5665, "lng": 77.3559}, {"lat": 28.6315, "lng": 77.2167}]',
'["Noida City Centre", "Sector 18", "Akshardham", "Yamuna Bank", "Connaught Place"]'),

('DTC-007', 'Vasant Kunj - Hauz Khas', 'Vasant Kunj', 'Hauz Khas Village', 12.4, 40, 18.00, 'regular',
'[{"lat": 28.5167, "lng": 77.1581}, {"lat": 28.5494, "lng": 77.2500}, {"lat": 28.5494, "lng": 77.2065}]',
'["Vasant Kunj", "Munirka", "IIT Delhi", "Hauz Khas"]'),

('DTC-008', 'Janakpuri West - Rajouri Garden', 'Janakpuri West', 'Rajouri Garden', 8.7, 30, 15.00, 'regular',
'[{"lat": 28.6219, "lng": 77.0854}, {"lat": 28.6219, "lng": 77.1200}, {"lat": 28.6467, "lng": 77.1200}]',
'["Janakpuri West", "Tilak Nagar", "Subhash Nagar", "Rajouri Garden"]');
