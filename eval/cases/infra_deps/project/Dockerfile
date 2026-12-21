FROM node:22-slim
WORKDIR /app
COPY package.json thumbnail.cjs ./
RUN npm install --omit=dev
CMD ["node", "thumbnail.cjs"]
