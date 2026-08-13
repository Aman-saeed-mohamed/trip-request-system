# Trip Request System

## Overview

Trip Request System is a Firebase Realtime Database application that allows riders to create trips and drivers to submit offers in real time.

## Features

- User Registration
- User Login
- Rider / Driver Roles
- Create Trip
- View Available Trips
- Real-Time Trip Listener
- Submit Offer
- View Offers
- Accept Offer
- Driver Location Update
- Driver Presence (Online / Offline)
- Firebase Authentication
- Firebase Realtime Database

## Technologies

- Node.js
- Firebase Authentication
- Firebase Realtime Database
- JavaScript (ES Modules)

## Project Structure

```
src/
 ├── controllers/
 ├── services/
 ├── models/
 ├── menu/
 └── firebase/
```

## How to Run

Install dependencies

```bash
npm install
```

Run the project

```bash
node index.js
```

## Test Scenario

1. Register Rider
2. Register Driver
3. Login as Rider
4. Create Trip
5. Login as Driver
6. Listen for Trips
7. Submit Offer
8. Login as Rider
9. View Offers
10. Accept Offer
11. Update Driver Location

## Firebase Structure

```
trips/
offers/
availableTrips/
driverLocations/
presence/
```

## Author

Aman Saeed# trip-system
