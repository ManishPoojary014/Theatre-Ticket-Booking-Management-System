# Theatre Ticket Booking Management System

A full-stack REST API application built with **Java Spring Boot**, **Spring Data JPA**, **MySQL**, and a **Bootstrap 5 + Vanilla JavaScript** frontend.

## 🚀 Features
- **Full CRUD Operations**: Add, view, update, and cancel bookings.
- **Automated Calculations**: Automatically calculates `TotalAmount = SeatsBooked * UnitPrice`.
- **Validations**: Ensures Seats Booked > 0 and validates the show time format.
- **Reporting**: Filter bookings by Show Date, Movie Name, or Customer Name.
- **Responsive UI**: Built with Bootstrap 5 for a clean, mobile-friendly interface.

## 🛠️ Tech Stack
- **Backend**: Java 17, Spring Boot 3, Spring Data JPA, Hibernate
- **Database**: MySQL
- **Frontend**: HTML5, Bootstrap 5, Vanilla JavaScript (Fetch API)
- **Build Tool**: Maven

## 📂 Project Structure
- `src/main/java/com/example/theatre/entity` - JPA Entity (`TheatreBooking`)
- `src/main/java/com/example/theatre/repository` - Spring Data JPA Repository
- `src/main/java/com/example/theatre/service` - Business Logic & Validation
- `src/main/java/com/example/theatre/controller` - REST API Endpoints
- `src/main/resources/static` - Frontend (HTML, CSS, JS)

## ⚙️ How to Run Locally

### 1. Database Setup
Open MySQL and run the following SQL commands:
```sql
CREATE DATABASE theatre_db;
USE theatre_db;

CREATE TABLE TheatreBookings (
    BookingID INT PRIMARY KEY AUTO_INCREMENT,
    CustomerName VARCHAR(100) NOT NULL,
    MovieName VARCHAR(100) NOT NULL,
    ShowDate DATE NOT NULL,
    ShowTime VARCHAR(20) NOT NULL,
    SeatsBooked INT NOT NULL,
    TotalAmount DECIMAL(10,2) NOT NULL
);

## 📸 Execution Screenshots

### Live UI Execution
![UI Screenshot](screenshots/ui.png)

### Database Output
![Database Screenshot](screenshots/database.png)

### REST API JSON Response
![API Screenshot](screenshots/api.png)