
FROM node:20-bookworm-slim

WORKDIR /app

RUN apt-get update && apt-get install -y gcc \
    && rm -rf /var/lib/apt/lists/*

COPY package.json ./
RUN npm install

COPY . .

RUN gcc marks.c -o marks

EXPOSE 3000

CMD ["npm", "start"]
