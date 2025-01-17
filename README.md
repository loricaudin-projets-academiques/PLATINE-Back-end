# Platine API

## Set up

3. Clone the project:

```bash
git clone https://forge.univ-lyon1.fr/but3-ra1/back-end.git
```

2. Install dependecies:

```bash
npm install
```

3. Create network

```bash
docker network create platine-network
```

## Run

### Linux

```bash
docker compose up
```

### Windows - Docker desktop

```bash
docker compose up --watch
```

## Production

### Build

```bash
npm run build
```

### Start

```bash
npm run start
```

## Database

Interact with DB:

### Update DB - First time

```bash
docker compose exec api npm run db:push
`

### Prisma studio - Manage data

```bash
docker compose exec api npx prisma studio
```

### Create migration - Call DB admin (Valentin, Thomas)

```bash
docker compose exec api npx prisma migrate dev
```

### Apply a migration

```bash
docker compose exec api npx prisma migrate deploy
```
### Push test data
```bash
docker compose exec api npm run prisma:seed
```
### Clear database
```bash
docker compose exec api npm run prisma:clear
```