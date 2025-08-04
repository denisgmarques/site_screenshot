# Imagem base com Node.js
FROM node:20-slim

# Instalar dependências do Chromium
RUN apt-get update && apt-get install -y \
  wget \
  ca-certificates \
  fonts-liberation \
  libappindicator3-1 \
  libasound2 \
  libatk-bridge2.0-0 \
  libatk1.0-0 \
  libcups2 \
  libdbus-1-3 \
  libgdk-pixbuf2.0-0 \
  libnspr4 \
  libnss3 \
  libx11-xcb1 \
  libxcomposite1 \
  libxdamage1 \
  libxrandr2 \
  libgbm1 \
  xdg-utils \
  --no-install-recommends && \
  apt-get clean && rm -rf /var/lib/apt/lists/*

# Criar diretório de trabalho
WORKDIR /app

# Copiar arquivos do projeto
COPY package*.json ./
COPY tsconfig.json ./

# Instalar dependências Node.js
RUN npm install -g npm@11.5.2 && npm install

COPY . .

RUN npm run build

# Expor porta
EXPOSE 3000

# Comando para iniciar o servidor
CMD ["node", "dist/index.js"]