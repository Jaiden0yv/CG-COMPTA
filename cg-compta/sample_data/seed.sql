-- sample data for demo
INSERT INTO users(email,password_hash,name) VALUES('demo@cgcompta.test','<hash>','Demo User');
INSERT INTO clients(user_id,name,email,phone,address) VALUES((SELECT id FROM users WHERE email='demo@cgcompta.test'),'Client Demo','client@demo.test','0123456789','1 rue Demo');
INSERT INTO quotes(user_id,client_id,reference,items,total) VALUES((SELECT id FROM users WHERE email='demo@cgcompta.test'), (SELECT id FROM clients WHERE name='Client Demo'), 'DEV-0001', '[{"label":"Création site","qty":1,"price":500}]', 500);
