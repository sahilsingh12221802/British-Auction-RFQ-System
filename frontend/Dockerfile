# Frontend Dockerfile - Development & Production
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install all dependencies (including dev dependencies for Vite)
RUN npm install

# Copy application code
COPY . .

# Expose port
EXPOSE 5173

# Default to dev mode, can be overridden in docker-compose
CMD ["npm", "run", "dev"]
