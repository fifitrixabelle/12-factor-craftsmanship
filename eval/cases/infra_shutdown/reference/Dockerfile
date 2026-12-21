FROM node:22-slim
WORKDIR /app
COPY package.json app.cjs ./
RUN npm install --omit=dev
EXPOSE 8080
CMD ["node", "app.cjs"]
