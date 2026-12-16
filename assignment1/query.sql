create database mern_web_db;
use mern_web_db;
-- Q1.
create table departments(department_id INT PRIMARY KEY  AUTO_INCREMENT,department_name VARCHAR(50) UNIQUE NOT NULL,location VARCHAR(50) NOT NULL);
desc departments;
create table users(id INT PRIMARY KEY AUTO_INCREMENT,first_name VARCHAR(50) NOT NULL,last_name VARCHAR(50) NOT NULL,
email VARCHAR(100) UNIQUE NOT NULL,phone VARCHAR(15) UNIQUE,city VARCHAR(50) NOT NULL,role ENUM('ADMIN', 'STAFF') DEFAULT 'STAFF',is_active BOOLEAN DEFAULT TRUE,
department_id INT ,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,FOREIGN KEY(department_id) REFERENCES departments(department_id));
desc users;
-- Q2.
insert into departments(department_name,location) values("IT"," Pune");
insert into departments(department_name,location) values("HR","Mumbai");
insert into departments(department_name,location) values("Finance","Nashik");
insert into departments(department_name,location) values("Marketing","Nagpur");
insert into departments(department_name,location) values("Sales","Kolhapur");

insert into users(first_name,last_name,email,phone,city,role,department_id) values("Rahul","Patil","rahul@example.com","9000000001","Pune","ADMIN",1);
insert into users(first_name,last_name,email,phone,city,role,department_id) values("Priya","Sharma","priya@example.com","9000000002","Mumbai","STAFF",2);
insert into users(first_name,last_name,email,phone,city,role,department_id) values("Amit","Deshmukh","amit@example.com","9000000003","Pune","STAFF",1);
insert into users(first_name,last_name,email,phone,city,role,department_id) values("Sneha","Joshi","sneha@example.com","9000000004","Nashik","STAFF",3);
insert into users(first_name,last_name,email,phone,city,role,department_id) values("Rohan","Shinde","rohan@example.com","9000000005","Mumbai","ADMIN",2);
insert into users(first_name,last_name,email,phone,city,role,department_id) values("Neha","Pawar","neha@example.com","9000000006","Pune","STAFF", 1);
insert into users(first_name,last_name,email,phone,city,role,department_id) values("Akash","Kadam","akash@example.com","9000000007","Nagpur","STAFF", 4);
insert into users(first_name,last_name,email,phone,city,role,department_id) values("Pooja","Jadhav","pooja@example.com","9000000008","Kolhapur","STAFF", 5);
insert into users(first_name,last_name,email,phone,city,role,department_id) values("Aditya","More","aditya@example.com","9000000009","Pune","STAFF", 1);
insert into users(first_name,last_name,email,phone,city,role,department_id) values("Sakshi","Kulkarni","sakshi@example.com","9000000010","Mumbai","ADMIN", 2);
select * from users;
-- Q3. Display all records from both the users and departments tables.
select * from departments;
select * from users;
-- Q4. Display only the first name, last name, email and phone number of all users.
select first_name,last_name,email,phone from users;
-- Q5. Display all users belonging to Pune.
select * from users where city ="Pune";
-- Q6. Display all active STAFF members belonging to Pune.
select * from users where city ="Pune" and role= "STAFF" and is_active = TRUE;
-- Q7. Display all users belonging to either Mumbai or Nashik.
 select * from users where city in ('Mumbai','Nashik');
-- Q8. Display all users in ascending order of their first name.
select * from users order by first_name;
-- Q9. Display the five most recently added users based on their ID.
select * from users order by id desc limit 5;
-- Q10. Display the first name, last name and department name of all users along with their respective departments.
select u.first_name,u.last_name,d.department_name from users u NATURAL JOIN departments d;
-- Q11. Display the first name, last name and email of all users working in the IT department
select u.first_name,u.last_name,u.email from users u NATURAL JOIN departments d where d.department_name ='IT';
-- Q12. Display the first name, last name and department location of all users working in departments located in Mumbai.
select u.first_name,u.last_name,d.location from users u NATURAL JOIN departments d where d.location = 'Mumbai';
-- Q13. Display the first name, last name and department name of all users having the ADMIN role along with
-- their respective departments.
select u.first_name,u.last_name,d.department_name from users u NATURAL JOIN departments d where role='ADMIN';
-- Q14. Display the first name, last name, user city and department name of all users belonging to Pune.
select u.first_name,u.last_name,u.city,d.department_name from users u NATURAL JOIN departments d where u.city='Pune';
-- Q15. Display all users along with their department names, sorted alphabetically by department name




