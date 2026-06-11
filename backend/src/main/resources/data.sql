-- Seed data for TicketHub
-- Passwords are BCrypt hashes of "password123"
-- Admin: admin@tickethub.com / password123
-- Agent: agent@tickethub.com / password123
-- User: user@tickethub.com / password123

-- Users
MERGE INTO users (id, name, email, phone, password, role, created_at) KEY(email) VALUES
('usr-001', 'Admin User', 'admin@tickethub.com', '+91-9876543210',
 '$2a$10$bB3uVt62pte/ZTpwRq7np../Yaz/mfy1Pjpj410IYQYeC2XaHAAoK', 'ADMIN', CURRENT_TIMESTAMP()),
('usr-002', 'Agent User', 'agent@tickethub.com', '+91-9876543211',
 '$2a$10$bB3uVt62pte/ZTpwRq7np../Yaz/mfy1Pjpj410IYQYeC2XaHAAoK', 'AGENT', CURRENT_TIMESTAMP()),
('usr-003', 'Regular User', 'user@tickethub.com', '+91-9876543212',
 '$2a$10$bB3uVt62pte/ZTpwRq7np../Yaz/mfy1Pjpj410IYQYeC2XaHAAoK', 'USER', CURRENT_TIMESTAMP());

-- Tickets (Bus, Train, Flight, Movie, Event, Concert, Sports, Theater)
MERGE INTO tickets (id, title, provider, source, destination, travel_date, departure_time, arrival_time, price, vip_price, premium_price, total_seats, available_seats, rating, description, image_url, category, active, created_at) KEY(id) VALUES
('TKT-BUS01', 'Mumbai-Pune Express', 'RedBus', 'Mumbai', 'Pune', DATEADD('DAY', 1, CURRENT_DATE), '08:00:00', '12:00:00', 500.0, 750.0, 600.0, 40, 40, 4.2, 'AC Sleeper bus with complimentary snacks and WiFi.', 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400', 'BUS', TRUE, CURRENT_TIMESTAMP()),
('TKT-BUS02', 'Delhi-Jaipur Luxury', 'IntrCity', 'Delhi', 'Jaipur', DATEADD('DAY', 2, CURRENT_DATE), '06:30:00', '11:30:00', 650.0, 975.0, 780.0, 40, 40, 4.5, 'Luxury Volvo bus with reclining seats and personal entertainment.', 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400', 'BUS', TRUE, CURRENT_TIMESTAMP()),
('TKT-TRN01', 'Rajdhani Express', 'Indian Railways', 'Delhi', 'Mumbai', DATEADD('DAY', 3, CURRENT_DATE), '16:00:00', '08:00:00', 2500.0, 4500.0, 3500.0, 120, 120, 4.7, 'Premium AC train with meals, bedding, and pantry car service.', 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=400', 'TRAIN', TRUE, CURRENT_TIMESTAMP()),
('TKT-TRN02', 'Shatabdi Express', 'Indian Railways', 'Chennai', 'Bangalore', DATEADD('DAY', 1, CURRENT_DATE), '06:00:00', '10:30:00', 1200.0, 2160.0, 1680.0, 80, 80, 4.4, 'Day train with breakfast, lunch, and executive chair car.', 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=400', 'TRAIN', TRUE, CURRENT_TIMESTAMP()),
('TKT-FLT01', 'Mumbai-Delhi SpiceJet', 'SpiceJet', 'Mumbai', 'Delhi', DATEADD('DAY', 1, CURRENT_DATE), '07:00:00', '09:15:00', 4500.0, 12000.0, 8000.0, 180, 180, 4.3, 'Non-stop flight with meals and 15kg baggage included.', 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400', 'FLIGHT', TRUE, CURRENT_TIMESTAMP()),
('TKT-FLT02', 'Delhi-Goa IndiGo', 'IndiGo', 'Delhi', 'Goa', DATEADD('DAY', 4, CURRENT_DATE), '10:00:00', '12:45:00', 5500.0, 14000.0, 9000.0, 180, 180, 4.6, 'Direct flight with panoramic views of the coast.', 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400', 'FLIGHT', TRUE, CURRENT_TIMESTAMP()),
('TKT-MOV01', 'Animal: The Blockbuster', 'PVR Cinemas', 'Delhi', 'Delhi', DATEADD('DAY', 1, CURRENT_DATE), '14:00:00', '17:00:00', 350.0, 600.0, 450.0, 200, 200, 4.1, 'Action-packed blockbuster with stunning visual effects.', 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400', 'MOVIE', TRUE, CURRENT_TIMESTAMP()),
('TKT-MOV02', 'Dune: Part Two', 'IMAX', 'Mumbai', 'Mumbai', DATEADD('DAY', 2, CURRENT_DATE), '19:00:00', '22:30:00', 450.0, 800.0, 600.0, 150, 150, 4.8, 'Epic sci-fi sequel - IMAX 3D experience.', 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400', 'MOVIE', TRUE, CURRENT_TIMESTAMP()),
('TKT-EVT01', 'EDM Night Festival', 'Sunburn', 'Goa', 'Goa', DATEADD('DAY', 10, CURRENT_DATE), '18:00:00', '23:59:00', 2000.0, 5000.0, 3500.0, 5000, 5000, 4.5, 'Biggest EDM festival with international DJs and light show.', 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400', 'EVENT', TRUE, CURRENT_TIMESTAMP()),
('TKT-CON01', 'A.R. Rahman Live', 'BookMyShow', 'Chennai', 'Chennai', DATEADD('DAY', 15, CURRENT_DATE), '19:00:00', '22:00:00', 1500.0, 5000.0, 3000.0, 3000, 3000, 4.9, 'Live in concert - musical night with the maestro.', 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400', 'CONCERT', TRUE, CURRENT_TIMESTAMP()),
('TKT-SPT01', 'IPL Final 2026', 'BCCI', 'Ahmedabad', 'Ahmedabad', DATEADD('DAY', 20, CURRENT_DATE), '19:30:00', '23:30:00', 2500.0, 15000.0, 8000.0, 100000, 100000, 4.8, 'IPL 2026 Grand Finale at Narendra Modi Stadium.', 'https://images.unsplash.com/photo-1461896836934-bd45ba8fcf9b?w=400', 'SPORTS', TRUE, CURRENT_TIMESTAMP()),
('TKT-THT01', 'The Comedy Show', 'BookMyShow', 'Bangalore', 'Bangalore', DATEADD('DAY', 5, CURRENT_DATE), '20:00:00', '22:30:00', 800.0, 1500.0, 1000.0, 500, 500, 4.3, 'Stand-up comedy night featuring top Indian comedians.', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', 'THEATER', TRUE, CURRENT_TIMESTAMP());