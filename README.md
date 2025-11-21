# TaskFlow

[API Documentation](https://registry.scalar.com/share/apis/wMr1TxptH1sonjX98TbTx)

## Getting Started
Install dependencies with command on terminal
```bash
bun install
```

Setup the environment variable with create a file `.env` and config the database
```env
DATABASE_URL="postgresql://<user>:<password>@localhost:5432/<dbname>?schema=public"
```

Generate prisma
```bash
bun prisma:generate
```

Migrate database
```bash
bun prisma:migrate
```

## Development
To start the development server run:
```bash
bun run dev
```

Open http://localhost:3000/ with your browser to see the result.

Open local API documentation:
```
http://localhost:3000/swagger
```

## Deployment
### Javascript Bundle
Run this on terminal
```bash
bun build:js
```
File bundle will generated on `dist/index.js`

to run the server
```bash
NODE_ENV=production bun ./dist/index.js
```

### Binary
Build for windows
```bash
bun build:windows
```

Build for linux
```bash
bun build:linux
chmod +x ./server
```

Build for mac os
```bash
bun build:mac
chmod +x ./server
```

Run the binary
for windows
```
.\server.exe
```

for linux and mac
```
./server
```