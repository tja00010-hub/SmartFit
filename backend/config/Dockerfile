# Use Node image
FROM node:18

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of backend code
COPY . .

# Expose backend port (change if your backend uses a different port)
EXPOSE 4000

# Start backend
CMD ["npm", "start"]