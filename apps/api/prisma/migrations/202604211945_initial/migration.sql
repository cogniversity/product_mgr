-- Initial schema generated from MVP domain model.
-- Run with: prisma migrate deploy

CREATE TABLE "User" (
  "id" TEXT PRIMARY KEY,
  "email" TEXT NOT NULL UNIQUE,
  "name" TEXT NOT NULL,
  "role" TEXT NOT NULL,
  "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE "Product" (
  "id" TEXT PRIMARY KEY,
  "name" TEXT NOT NULL,
  "ownerId" TEXT NOT NULL REFERENCES "User"("id"),
  "lifecycle" TEXT NOT NULL DEFAULT 'DISCOVERY',
  "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE "Initiative" (
  "id" TEXT PRIMARY KEY,
  "title" TEXT NOT NULL,
  "priority" INT NOT NULL DEFAULT 2,
  "ownerId" TEXT NOT NULL REFERENCES "User"("id"),
  "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE "WorkItem" (
  "id" TEXT PRIMARY KEY,
  "title" TEXT NOT NULL,
  "type" TEXT NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'PLANNED',
  "priority" INT NOT NULL DEFAULT 2,
  "estimateHours" INT NOT NULL,
  "plannedStart" TIMESTAMP NULL,
  "plannedEnd" TIMESTAMP NULL,
  "forecastEnd" TIMESTAMP NULL,
  "productId" TEXT NULL REFERENCES "Product"("id"),
  "initiativeId" TEXT NULL REFERENCES "Initiative"("id"),
  "parentId" TEXT NULL REFERENCES "WorkItem"("id"),
  "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE "Assignment" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL REFERENCES "User"("id"),
  "workItemId" TEXT NOT NULL REFERENCES "WorkItem"("id"),
  "allocationPercent" INT NOT NULL,
  "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE "ForecastSnapshot" (
  "id" TEXT PRIMARY KEY,
  "entityType" TEXT NOT NULL,
  "entityId" TEXT NOT NULL,
  "baselineDate" TIMESTAMP NULL,
  "forecastDate" TIMESTAMP NOT NULL,
  "deltaDays" INT NOT NULL,
  "confidence" TEXT NOT NULL,
  "createdAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE "AuditEvent" (
  "id" TEXT PRIMARY KEY,
  "actorUserId" TEXT NULL,
  "action" TEXT NOT NULL,
  "entityType" TEXT NOT NULL,
  "entityId" TEXT NOT NULL,
  "metadata" JSONB NULL,
  "createdAt" TIMESTAMP NOT NULL DEFAULT NOW()
);
