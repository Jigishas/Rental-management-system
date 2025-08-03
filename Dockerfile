# Use official Node.js LTS image
FROM node:18

# Create app directory
WORKDIR /usr/src/app

# Copy backend package files
COPY backend/package*.json ./

# Install backend dependencies
RUN npm install

# Copy backend source code
COPY backend ./

# Expose backend port (assuming 3000)
EXPOSE 3000

# Start backend server
CMD ["node", "server.js"]
