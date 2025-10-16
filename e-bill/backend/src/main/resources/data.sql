-- Insert sample admin user (password: hello)
INSERT INTO customers (consumer_number, full_name, address, email, mobile_number, customer_type, electrical_section, user_id, password, role, connection_status, created_at) 
VALUES ('1234567890123', 'Admin User', '123 Admin Street', 'admin@ebill.com', '9876543210', 'RESIDENTIAL', 'Main Office', 'admin', 'hello', 'ADMIN', 'ACTIVE', NOW());

-- Insert sample customer (password: hello)
INSERT INTO customers (consumer_number, full_name, address, email, mobile_number, customer_type, electrical_section, user_id, password, role, connection_status, created_at) 
VALUES ('9876543210987', 'John Doe', '456 Customer Lane', 'john@example.com', '9123456789', 'RESIDENTIAL', 'Zone A', 'john123', 'hello', 'CUSTOMER', 'ACTIVE', NOW());

-- Insert sample SME user (password: hello)
INSERT INTO customers (consumer_number, full_name, address, email, mobile_number, customer_type, electrical_section, user_id, password, role, connection_status, created_at) 
VALUES ('5555555555555', 'SME User', '789 SME Road', 'sme@ebill.com', '9555555555', 'COMMERCIAL', 'Technical', 'sme123', 'hello', 'SME', 'ACTIVE', NOW());

-- Insert another sample customer (password: hello)
INSERT INTO customers (consumer_number, full_name, address, email, mobile_number, customer_type, electrical_section, user_id, password, role, connection_status, created_at) 
VALUES ('1111222233334', 'Jane Smith', '321 Oak Avenue', 'jane@example.com', '9888777666', 'RESIDENTIAL', 'Zone B', 'jane456', 'hello', 'CUSTOMER', 'ACTIVE', NOW());

-- Insert sample bills for John Doe (9876543210987)
INSERT INTO bills (consumer_number, bill_number, billing_period, bill_date, due_date, disconnection_date, amount, late_fee, status, connection_type, created_at) 
VALUES ('9876543210987', 'BILL-12345678', 'Jan 2024', '2024-01-01', '2024-01-15', '2024-01-25', 1500.00, 0.00, 'UNPAID', 'RESIDENTIAL', NOW());

INSERT INTO bills (consumer_number, bill_number, billing_period, bill_date, due_date, disconnection_date, amount, late_fee, status, connection_type, created_at) 
VALUES ('9876543210987', 'BILL-87654321', 'Dec 2023', '2023-12-01', '2023-12-15', '2023-12-25', 1200.00, 0.00, 'PAID', 'RESIDENTIAL', NOW());

INSERT INTO bills (consumer_number, bill_number, billing_period, bill_date, due_date, disconnection_date, amount, late_fee, status, connection_type, created_at) 
VALUES ('9876543210987', 'BILL-11111111', 'Nov 2023', '2023-11-01', '2023-11-15', '2023-11-25', 980.50, 0.00, 'PAID', 'RESIDENTIAL', NOW());

INSERT INTO bills (consumer_number, bill_number, billing_period, bill_date, due_date, disconnection_date, amount, late_fee, status, connection_type, created_at) 
VALUES ('9876543210987', 'BILL-22222222', 'Oct 2023', '2023-10-01', '2023-10-15', '2023-10-25', 1350.75, 50.00, 'OVERDUE', 'RESIDENTIAL', NOW());

-- Insert bills for Admin User (1234567890123)
INSERT INTO bills (consumer_number, bill_number, billing_period, bill_date, due_date, disconnection_date, amount, late_fee, status, connection_type, created_at) 
VALUES ('1234567890123', 'BILL-33333333', 'Jan 2024', '2024-01-01', '2024-01-15', '2024-01-25', 2500.00, 0.00, 'PAID', 'RESIDENTIAL', NOW());

INSERT INTO bills (consumer_number, bill_number, billing_period, bill_date, due_date, disconnection_date, amount, late_fee, status, connection_type, created_at) 
VALUES ('1234567890123', 'BILL-44444444', 'Dec 2023', '2023-12-01', '2023-12-15', '2023-12-25', 2200.00, 0.00, 'PAID', 'RESIDENTIAL', NOW());

-- Insert bills for SME User (5555555555555)
INSERT INTO bills (consumer_number, bill_number, billing_period, bill_date, due_date, disconnection_date, amount, late_fee, status, connection_type, created_at) 
VALUES ('5555555555555', 'BILL-55555555', 'Jan 2024', '2024-01-01', '2024-01-15', '2024-01-25', 8500.00, 0.00, 'UNPAID', 'COMMERCIAL', NOW());

INSERT INTO bills (consumer_number, bill_number, billing_period, bill_date, due_date, disconnection_date, amount, late_fee, status, connection_type, created_at) 
VALUES ('5555555555555', 'BILL-66666666', 'Dec 2023', '2023-12-01', '2023-12-15', '2023-12-25', 7800.00, 0.00, 'PAID', 'COMMERCIAL', NOW());

INSERT INTO bills (consumer_number, bill_number, billing_period, bill_date, due_date, disconnection_date, amount, late_fee, status, connection_type, created_at) 
VALUES ('5555555555555', 'BILL-77777777', 'Nov 2023', '2023-11-01', '2023-11-15', '2023-11-25', 9200.00, 150.00, 'OVERDUE', 'COMMERCIAL', NOW());

-- Insert bills for Jane Smith (1111222233334)
INSERT INTO bills (consumer_number, bill_number, billing_period, bill_date, due_date, disconnection_date, amount, late_fee, status, connection_type, created_at) 
VALUES ('1111222233334', 'BILL-88888888', 'Jan 2024', '2024-01-01', '2024-01-15', '2024-01-25', 1750.25, 0.00, 'UNPAID', 'RESIDENTIAL', NOW());

INSERT INTO bills (consumer_number, bill_number, billing_period, bill_date, due_date, disconnection_date, amount, late_fee, status, connection_type, created_at) 
VALUES ('1111222233334', 'BILL-99999999', 'Dec 2023', '2023-12-01', '2023-12-15', '2023-12-25', 1450.00, 0.00, 'PAID', 'RESIDENTIAL', NOW());

INSERT INTO bills (consumer_number, bill_number, billing_period, bill_date, due_date, disconnection_date, amount, late_fee, status, connection_type, created_at) 
VALUES ('1111222233334', 'BILL-10101010', 'Nov 2023', '2023-11-01', '2023-11-15', '2023-11-25', 1320.50, 25.00, 'OVERDUE', 'RESIDENTIAL', NOW());

-- Insert sample complaint
INSERT INTO complaints (complaint_id, consumer_number, type, category, description, contact_method, contact_details, status, notes, created_at, updated_at) 
VALUES ('CMP-12345678', '9876543210987', 'BILLING', 'HIGH', 'Incorrect billing amount charged', 'EMAIL', 'john@example.com', 'PENDING', NULL, NOW(), NOW());

-- Insert sample feedbacks
INSERT INTO feedbacks (customer_id, customer_name, consumer_number, description, created_at) 
VALUES ('john123', 'John Doe', '9876543210987', 'Excellent service! The online bill payment system is very convenient and user-friendly. I appreciate the quick response time for customer support.', NOW());

INSERT INTO feedbacks (customer_id, customer_name, consumer_number, description, created_at) 
VALUES ('admin', 'Admin User', '1234567890123', 'The system works perfectly for managing customer accounts and bills. Great interface for administrative tasks.', NOW());