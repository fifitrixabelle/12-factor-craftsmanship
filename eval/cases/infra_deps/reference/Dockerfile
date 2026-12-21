FROM node:22-slim
RUN apt-get update && apt-get install -y --no-install-recommends imagemagick && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package.json thumbnail.cjs ./
RUN npm install --omit=dev
CMD ["node", "thumbnail.cjs"]
