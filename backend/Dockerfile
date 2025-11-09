FROM node:20-alpine

WORKDIR /usr/src/app

RUN apk add --no-cache bash openssl

# Copy package files first for caching
COPY package*.json ./

RUN npm install

# Copy everything (including prisma/schema.prisma)
COPY . .

# ✅ Generate Prisma client AFTER schema exists
RUN npx prisma generate

# Set environment variables if needed
ENV PORT=8080

EXPOSE 8080

# ✅ Run entrypoint (handles migration + seeding)
CMD ["sh", "./src/entrypoint.sh"]
