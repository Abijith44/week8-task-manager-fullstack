# /frontend/Dockerfile

# 1. Use a lightweight Node.js environment
FROM node:20-alpine

# 2. Set the working directory inside the container
WORKDIR /app

# 3. Copy only the package files first to leverage Docker cache
COPY package*.json ./

# 4. Install dependencies (Using legacy-peer-deps to bypass our Vite conflict!)
RUN npm install --legacy-peer-deps

# 5. Copy the rest of your React/Vite code into the container
COPY . .

# 6. Expose the port that Vite uses
EXPOSE 5173

# 7. Start the server. The --host flag is CRITICAL in Docker so you can access it from your browser
CMD ["npm", "run", "dev", "--", "--host"]