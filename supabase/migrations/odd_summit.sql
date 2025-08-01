-- Demo Data for Belle Beauté Beauty Parlour
-- Run this after creating the schema

-- Insert demo users
INSERT INTO users (name, email, password, phone, role, loyalty_points, total_spent, is_active, email_verified) VALUES
-- Customers
('Sarah Johnson', 'customer@demo.com', '$2b$10$rQZ9vKzQ8X1YjKzQ8X1YjO8X1YjKzQ8X1YjKzQ8X1YjKzQ8X1YjKzQ', '(555) 123-4567', 'customer', 150, 850.00, TRUE, TRUE),
('Mike Chen', 'mike@example.com', '$2b$10$rQZ9vKzQ8X1YjKzQ8X1YjO8X1YjKzQ8X1YjKzQ8X1YjKzQ8X1YjKzQ', '(555) 234-5678', 'customer', 75, 420.00, TRUE, TRUE),
('Anna Davis', 'anna@example.com', '$2b$10$rQZ9vKzQ8X1YjKzQ8X1YjO8X1YjKzQ8X1YjKzQ8X1YjKzQ8X1YjKzQ', '(555) 345-6789', 'customer', 200, 1200.00, TRUE, TRUE),
('Lisa Wilson', 'lisa@example.com', '$2b$10$rQZ9vKzQ8X1YjKzQ8X1YjO8X1YjKzQ8X1YjKzQ8X1YjKzQ8X1YjKzQ', '(555) 456-7890', 'customer', 90, 650.00, TRUE, TRUE),

-- Artists
('Emma Wilson', 'artist@demo.com', '$2b$10$rQZ9vKzQ8X1YjKzQ8X1YjO8X1YjKzQ8X1YjKzQ8X1YjKzQ8X1YjKzQ', '(555) 567-8901', 'artist', 0, 0, TRUE, TRUE),
('Lisa Rodriguez', 'lisa.rodriguez@bellebeaute.com', '$2b$10$rQZ9vKzQ8X1YjKzQ8X1YjO8X1YjKzQ8X1YjKzQ8X1YjKzQ8X1YjKzQ', '(555) 678-9012', 'artist', 0, 0, TRUE, TRUE),
('Maria Rodriguez', 'maria@bellebeaute.com', '$2b$10$rQZ9vKzQ8X1YjKzQ8X1YjO8X1YjKzQ8X1YjKzQ8X1YjKzQ8X1YjKzQ', '(555) 789-0123', 'artist', 0, 0, TRUE, TRUE),

-- Admin
('Admin User', 'admin@demo.com', '$2b$10$rQZ9vKzQ8X1YjKzQ8X1YjO8X1YjKzQ8X1YjKzQ8X1YjKzQ8X1YjKzQ', '(555) 890-1234', 'admin', 0, 0, TRUE, TRUE);

-- Update artist specific fields
UPDATE users SET 
    specializations = '["Hair Styling", "Makeup Artistry", "Bridal Services"]',
    experience_years = 5,
    rating = 4.8,
    total_reviews = 156,
    commission_rate = 0.30
WHERE email = 'artist@demo.com';

UPDATE users SET 
    specializations = '["Skincare", "Facial Treatments", "Anti-aging"]',
    experience_years = 7,
    rating = 4.9,
    total_reviews = 203,
    commission_rate = 0.35
WHERE email = 'lisa.rodriguez@bellebeaute.com';

UPDATE users SET 
    specializations = '["Nail Art", "Manicure", "Pedicure"]',
    experience_years = 3,
    rating = 4.7,
    total_reviews = 89,
    commission_rate = 0.25
WHERE email = 'maria@bellebeaute.com';

-- Insert artist availability
INSERT INTO artist_availability (artist_id, day_of_week, start_time, end_time, is_available) VALUES
-- Emma Wilson (artist@demo.com - id: 5)
(5, 'monday', '09:00:00', '18:00:00', TRUE),
(5, 'tuesday', '09:00:00', '18:00:00', TRUE),
(5, 'wednesday', '09:00:00', '18:00:00', TRUE),
(5, 'thursday', '09:00:00', '18:00:00', TRUE),
(5, 'friday', '09:00:00', '18:00:00', TRUE),
(5, 'saturday', '10:00:00', '16:00:00', TRUE),
(5, 'sunday', '10:00:00', '16:00:00', FALSE),

-- Lisa Rodriguez (id: 6)
(6, 'monday', '09:00:00', '17:00:00', TRUE),
(6, 'tuesday', '09:00:00', '17:00:00', TRUE),
(6, 'wednesday', '09:00:00', '17:00:00', TRUE),
(6, 'thursday', '09:00:00', '17:00:00', TRUE),
(6, 'friday', '09:00:00', '17:00:00', TRUE),
(6, 'saturday', '10:00:00', '15:00:00', TRUE),
(6, 'sunday', '10:00:00', '15:00:00', FALSE),

-- Maria Rodriguez (id: 7)
(7, 'monday', '10:00:00', '19:00:00', TRUE),
(7, 'tuesday', '10:00:00', '19:00:00', TRUE),
(7, 'wednesday', '10:00:00', '19:00:00', TRUE),
(7, 'thursday', '10:00:00', '19:00:00', TRUE),
(7, 'friday', '10:00:00', '19:00:00', TRUE),
(7, 'saturday', '09:00:00', '17:00:00', TRUE),
(7, 'sunday', '09:00:00', '17:00:00', FALSE);

-- Insert services
INSERT INTO services (name, description, category, price, duration_minutes, is_active, popularity_score, rating, total_reviews) VALUES
('Hair Styling & Cut', 'Professional hair cutting and styling service with consultation', 'hair', 85.00, 90, TRUE, 95, 4.8, 156),
('Facial Treatment', 'Deep cleansing and rejuvenating facial treatment for all skin types', 'skincare', 120.00, 60, TRUE, 88, 4.9, 203),
('Makeup Session', 'Professional makeup application for special occasions', 'makeup', 95.00, 75, TRUE, 76, 4.7, 89),
('Bridal Package', 'Complete bridal beauty package including hair and makeup', 'bridal', 350.00, 180, TRUE, 92, 4.9, 45),
('Nail Art & Manicure', 'Creative nail art with professional manicure', 'nails', 45.00, 45, TRUE, 65, 4.6, 78),
('Deep Conditioning Treatment', 'Intensive hair treatment for damaged or dry hair', 'hair', 65.00, 60, TRUE, 70, 4.7, 92),
('Anti-Aging Facial', 'Specialized facial treatment targeting signs of aging', 'skincare', 150.00, 75, TRUE, 85, 4.8, 134),
('Eyebrow Shaping', 'Professional eyebrow threading and shaping', 'makeup', 35.00, 30, TRUE, 80, 4.6, 167),
('Spa Relaxation Package', 'Full body relaxation with massage and aromatherapy', 'spa', 200.00, 120, TRUE, 75, 4.8, 98),
('Pedicure Deluxe', 'Luxury pedicure with foot massage and nail art', 'nails', 65.00, 60, TRUE, 68, 4.5, 112);

-- Link services to artists
INSERT INTO service_artists (service_id, artist_id) VALUES
-- Emma Wilson can do hair, makeup, bridal
(1, 5), (3, 5), (4, 5), (6, 5), (8, 5),
-- Lisa Rodriguez can do skincare, facials, spa
(2, 6), (7, 6), (9, 6),
-- Maria Rodriguez can do nails
(5, 7), (10, 7);

-- Insert products/inventory
INSERT INTO products (name, brand, category, description, price, cost_price, current_stock, min_stock_level, max_stock_level, unit, supplier_name, is_active) VALUES
('Foundation - Shade 3', 'Luxury Beauty', 'makeup', 'High-coverage liquid foundation', 45.00, 25.00, 5, 10, 50, 'piece', 'Beauty Supplies Co.', TRUE),
('Hair Serum - Argan Oil', 'Natural Care', 'haircare', 'Nourishing argan oil hair serum', 28.00, 15.00, 3, 8, 30, 'ml', 'Hair Products Ltd.', TRUE),
('Moisturizing Cream', 'Skin Essentials', 'skincare', 'Daily moisturizing cream for all skin types', 35.00, 20.00, 25, 15, 60, 'piece', 'Skincare Distributors', TRUE),
('Nail Polish - Red', 'Color Pro', 'makeup', 'Long-lasting nail polish in classic red', 15.00, 8.00, 2, 5, 25, 'piece', 'Nail Art Supplies', TRUE),
('Makeup Brushes Set', 'Pro Tools', 'tools', 'Professional makeup brush set', 55.00, 30.00, 15, 10, 40, 'set', 'Beauty Tools Inc.', TRUE),
('Facial Cleanser', 'Pure Glow', 'skincare', 'Gentle daily facial cleanser', 22.00, 12.00, 40, 20, 80, 'ml', 'Skincare Distributors', TRUE),
('Hair Styling Gel', 'Style Master', 'haircare', 'Strong hold styling gel', 18.00, 10.00, 12, 8, 35, 'ml', 'Hair Products Ltd.', TRUE),
('Lipstick - Rose', 'Luxury Beauty', 'makeup', 'Matte finish lipstick in rose shade', 32.00, 18.00, 8, 6, 30, 'piece', 'Beauty Supplies Co.', TRUE),
('Cuticle Oil', 'Nail Care Pro', 'tools', 'Nourishing cuticle oil', 12.00, 6.00, 20, 15, 50, 'ml', 'Nail Art Supplies', TRUE),
('Anti-Aging Serum', 'Age Defying', 'skincare', 'Vitamin C anti-aging serum', 85.00, 45.00, 6, 8, 25, 'ml', 'Skincare Distributors', TRUE);

-- Insert sample appointments
INSERT INTO appointments (customer_id, artist_id, appointment_date, start_time, end_time, duration_minutes, status, total_amount, payment_status, payment_method) VALUES
(1, 5, '2024-01-25', '10:00:00', '11:30:00', 90, 'confirmed', 85.00, 'deposit-paid', 'card'),
(2, 6, '2024-01-25', '14:00:00', '15:00:00', 60, 'pending', 120.00, 'pending', 'online'),
(3, 5, '2024-01-26', '11:00:00', '12:15:00', 75, 'confirmed', 95.00, 'fully-paid', 'card'),
(4, 7, '2024-01-26', '15:00:00', '15:45:00', 45, 'completed', 45.00, 'fully-paid', 'cash'),
(1, 5, '2024-02-14', '09:00:00', '12:00:00', 180, 'confirmed', 350.00, 'deposit-paid', 'card');

-- Link appointments to services
INSERT INTO appointment_services (appointment_id, service_id) VALUES
(1, 1), -- Hair styling
(2, 2), -- Facial
(3, 3), -- Makeup
(4, 5), -- Nail art
(5, 4); -- Bridal package

-- Insert sample payments
INSERT INTO payments (appointment_id, amount, payment_type, payment_method, payment_status, transaction_id) VALUES
(1, 17.00, 'deposit', 'card', 'completed', 'TXN-12345'),
(3, 95.00, 'full', 'card', 'completed', 'TXN-12346'),
(4, 45.00, 'full', 'cash', 'completed', 'TXN-12347'),
(5, 70.00, 'deposit', 'card', 'completed', 'TXN-12348');

-- Insert sample reviews
INSERT INTO reviews (appointment_id, customer_id, artist_id, service_id, rating, comment, is_verified) VALUES
(4, 4, 7, 5, 5, 'Amazing nail art! Maria is incredibly talented and professional.', TRUE),
(3, 3, 5, 3, 5, 'Perfect makeup for my event. Emma really knows what she\'s doing!', TRUE);

-- Insert sample notifications
INSERT INTO notifications (user_id, type, title, message) VALUES
(1, 'reminder', 'Appointment Reminder', 'Your appointment is tomorrow at 10:00 AM with Emma Wilson'),
(2, 'appointment', 'Appointment Confirmed', 'Your facial treatment has been confirmed for tomorrow at 2:00 PM'),
(5, 'appointment', 'New Appointment', 'You have a new appointment booked for tomorrow'),
(8, 'system', 'Low Stock Alert', 'Foundation - Shade 3 is running low (5 units remaining)');

-- Insert system settings
INSERT INTO system_settings (setting_key, setting_value, description) VALUES
('business_hours_start', '09:00', 'Business opening time'),
('business_hours_end', '18:00', 'Business closing time'),
('appointment_buffer_minutes', '15', 'Buffer time between appointments'),
('deposit_percentage', '20', 'Deposit percentage for appointments'),
('loyalty_points_rate', '10', 'Points earned per dollar spent (percentage)'),
('reminder_hours_before', '24', 'Hours before appointment to send reminder'),
('cancellation_hours_limit', '24', 'Minimum hours before appointment to allow cancellation');