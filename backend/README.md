# Real Estate Listings API


## Installation

```bash
npm install
```

## Generating prisma client

```bash
npm prisma generate
```

## Running the app

```bash
# development
npm run start

# watch mode
npm run start:dev

```

## DB Seeding

```bash
npx ts-node prisma/seed.ts

#optional for schema changes
npx prisma migrate dev --name init    # Run migrations
npx prisma generate                   # Regenerate prisma client

```


## Example API calls

### 1. Get filtered listings
```

http://localhost:8000/listings?price_min=100000&price_max=20000000&beds=4&type=apartment&suburb=Lalitpur&keyword=luxury&isAdmin=true&page=1&limit=10
```

Filters:  
price_min / price_max → property price range  
beds / baths → number of bedrooms / bathrooms  
type → property type (apartment, house, villa, etc.)  
suburb → suburb name  
keyword → searches title & description  
isAdmin → true shows internalNotes, false hides  
page / limit → pagination


### 2. Get property by ID
```
GET http://localhost:8000/listings/p2?isAdmin=false
```

isAdmin=false hides internal notes


## Testing
```bash
npm run test:e2e
```