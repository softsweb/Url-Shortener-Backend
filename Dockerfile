# Use Node.js 22 LTS
FROM node:22

WORKDIR /app

# Install build tools (needed for some deps like bcrypt, canvas, etc.)
RUN apt-get update && \
    apt-get install -y python3 build-essential && \
    rm -rf /var/lib/apt/lists/*

# Install nodemon globally
RUN npm install -g nodemon

# Copy package files first
COPY package.json package-lock.json ./

RUN npm install

# Copy rest of the code
COPY . .

EXPOSE 3000
# CMD ["nodemon", "src/app.js"]
ENTRYPOINT ["/app/entrypoint.sh"]

