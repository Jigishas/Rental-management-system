# Rental Management System

This project is a Rental Management System consisting of a backend API service and a React Native frontend app.

## Project Structure

- `backend/`: Node.js Express backend API service
- `frontend/`: React Native frontend app

## Prerequisites

- Node.js (v18 recommended)
- npm
- Android/iOS device or emulator for running the React Native app
- Docker (for containerizing the backend)

## Running the Backend Locally

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the backend server:
   ```
   node server.js
   ```

The backend server will start on port 3000 by default.

## Running the Frontend Locally

1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the Metro bundler:
   ```
   npm start
   ```

4. Run the app on an Android device/emulator:
   ```
   npx react-native run-android
   ```

5. Run the app on an iOS device/simulator:
   ```
   npx react-native run-ios
   ```

## Running the Backend with Docker

1. Build the Docker image:
   ```
   docker build -t rental-backend .
   ```

2. Run the Docker container:
   ```
   docker run -p 3000:3000 rental-backend
   ```

The backend API will be accessible at `http://localhost:3000`.

## Notes

- The React Native frontend is not containerized and should be run on a device or emulator.
- Ensure your development machine and device/emulator are on the same network for Metro bundler to connect.
- For SVG support in React Native, the project uses `react-native-svg-transformer` configured in `metro.config.js`.

## License

This project is licensed under the MIT License.
