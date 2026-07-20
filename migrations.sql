CREATE TABLE IF NOT EXISTS "__EFMigrationsHistory" (
    "MigrationId" TEXT NOT NULL CONSTRAINT "PK___EFMigrationsHistory" PRIMARY KEY,
    "ProductVersion" TEXT NOT NULL
);

BEGIN TRANSACTION;
CREATE TABLE "ApiKeys" (
    "Id" TEXT NOT NULL CONSTRAINT "PK_ApiKeys" PRIMARY KEY,
    "UserId" TEXT NOT NULL,
    "KeyHash" TEXT NOT NULL,
    "Name" TEXT NOT NULL,
    "LastUsedAt" TEXT NULL,
    "ExpiresAt" TEXT NULL,
    "CreatedAt" TEXT NOT NULL,
    "UpdatedAt" TEXT NOT NULL
);

CREATE TABLE "AuditLogs" (
    "Id" TEXT NOT NULL CONSTRAINT "PK_AuditLogs" PRIMARY KEY,
    "UserId" TEXT NULL,
    "Action" TEXT NOT NULL,
    "Entity" TEXT NOT NULL,
    "Details" TEXT NOT NULL,
    "IpAddress" TEXT NOT NULL,
    "CreatedAt" TEXT NOT NULL,
    "UpdatedAt" TEXT NOT NULL
);

CREATE TABLE "PromptTemplates" (
    "Id" TEXT NOT NULL CONSTRAINT "PK_PromptTemplates" PRIMARY KEY,
    "Title" TEXT NOT NULL,
    "Content" TEXT NOT NULL,
    "Category" TEXT NOT NULL,
    "IsPublic" INTEGER NOT NULL,
    "UserId" TEXT NULL,
    "CreatedAt" TEXT NOT NULL,
    "UpdatedAt" TEXT NOT NULL
);

CREATE TABLE "SubscriptionPlans" (
    "Id" TEXT NOT NULL CONSTRAINT "PK_SubscriptionPlans" PRIMARY KEY,
    "Name" TEXT NOT NULL,
    "Description" TEXT NOT NULL,
    "PriceMonthly" TEXT NOT NULL,
    "PriceYearly" TEXT NOT NULL,
    "MaxTokens" INTEGER NOT NULL,
    "FileUploadEnabled" INTEGER NOT NULL,
    "ApiAccessEnabled" INTEGER NOT NULL,
    "PrioritySupport" INTEGER NOT NULL,
    "CreatedAt" TEXT NOT NULL,
    "UpdatedAt" TEXT NOT NULL
);

CREATE TABLE "UserFeedbacks" (
    "Id" TEXT NOT NULL CONSTRAINT "PK_UserFeedbacks" PRIMARY KEY,
    "UserId" TEXT NOT NULL,
    "MessageId" TEXT NULL,
    "Rating" INTEGER NOT NULL,
    "Comment" TEXT NOT NULL,
    "CreatedAt" TEXT NOT NULL,
    "UpdatedAt" TEXT NOT NULL
);

CREATE TABLE "Users" (
    "Id" TEXT NOT NULL CONSTRAINT "PK_Users" PRIMARY KEY,
    "Email" TEXT NOT NULL,
    "PasswordHash" TEXT NOT NULL,
    "FirstName" TEXT NOT NULL,
    "LastName" TEXT NOT NULL,
    "Role" TEXT NOT NULL DEFAULT 'User',
    "SubscriptionPlan" TEXT NOT NULL DEFAULT 'Free',
    "EmailConfirmed" INTEGER NOT NULL,
    "RefreshToken" TEXT NULL,
    "RefreshTokenExpiry" TEXT NULL,
    "LastLoginAt" TEXT NULL,
    "CreatedAt" TEXT NOT NULL,
    "UpdatedAt" TEXT NOT NULL
);

CREATE TABLE "Conversations" (
    "Id" TEXT NOT NULL CONSTRAINT "PK_Conversations" PRIMARY KEY,
    "UserId" TEXT NOT NULL,
    "Title" TEXT NOT NULL,
    "Model" TEXT NOT NULL,
    "IsPinned" INTEGER NOT NULL,
    "CreatedAt" TEXT NOT NULL,
    "UpdatedAt" TEXT NOT NULL,
    CONSTRAINT "FK_Conversations_Users_UserId" FOREIGN KEY ("UserId") REFERENCES "Users" ("Id") ON DELETE CASCADE
);

CREATE TABLE "UploadedDocuments" (
    "Id" TEXT NOT NULL CONSTRAINT "PK_UploadedDocuments" PRIMARY KEY,
    "UserId" TEXT NOT NULL,
    "FileName" TEXT NOT NULL,
    "ContentType" TEXT NOT NULL,
    "StoragePath" TEXT NOT NULL,
    "Size" INTEGER NOT NULL,
    "UploadedAt" TEXT NOT NULL,
    "CreatedAt" TEXT NOT NULL,
    "UpdatedAt" TEXT NOT NULL,
    CONSTRAINT "FK_UploadedDocuments_Users_UserId" FOREIGN KEY ("UserId") REFERENCES "Users" ("Id") ON DELETE CASCADE
);

CREATE TABLE "UploadedImages" (
    "Id" TEXT NOT NULL CONSTRAINT "PK_UploadedImages" PRIMARY KEY,
    "UserId" TEXT NOT NULL,
    "FileName" TEXT NOT NULL,
    "ContentType" TEXT NOT NULL,
    "StoragePath" TEXT NOT NULL,
    "Size" INTEGER NOT NULL,
    "UploadedAt" TEXT NOT NULL,
    "CreatedAt" TEXT NOT NULL,
    "UpdatedAt" TEXT NOT NULL,
    CONSTRAINT "FK_UploadedImages_Users_UserId" FOREIGN KEY ("UserId") REFERENCES "Users" ("Id") ON DELETE CASCADE
);

CREATE TABLE "Messages" (
    "Id" TEXT NOT NULL CONSTRAINT "PK_Messages" PRIMARY KEY,
    "ConversationId" TEXT NOT NULL,
    "Role" TEXT NOT NULL,
    "Content" TEXT NOT NULL,
    "Model" TEXT NOT NULL,
    "TokensUsed" INTEGER NOT NULL,
    "CreatedAt" TEXT NOT NULL,
    "UpdatedAt" TEXT NOT NULL,
    CONSTRAINT "FK_Messages_Conversations_ConversationId" FOREIGN KEY ("ConversationId") REFERENCES "Conversations" ("Id") ON DELETE CASCADE
);

INSERT INTO "SubscriptionPlans" ("Id", "ApiAccessEnabled", "CreatedAt", "Description", "FileUploadEnabled", "MaxTokens", "Name", "PriceMonthly", "PriceYearly", "PrioritySupport", "UpdatedAt")
VALUES ('11111111-1111-1111-1111-111111111111', 0, '2026-07-18 08:20:02.3868966', 'For individuals exploring AI', 0, 10000, 'Free', '0.0', '0.0', 0, '2026-07-18 08:20:02.3870643');
SELECT changes();

INSERT INTO "SubscriptionPlans" ("Id", "ApiAccessEnabled", "CreatedAt", "Description", "FileUploadEnabled", "MaxTokens", "Name", "PriceMonthly", "PriceYearly", "PrioritySupport", "UpdatedAt")
VALUES ('22222222-2222-2222-2222-222222222222', 0, '2026-07-18 08:20:02.3872509', 'For small teams', 1, 50000, 'Basic', '9.99', '99.99', 0, '2026-07-18 08:20:02.3872511');
SELECT changes();

INSERT INTO "SubscriptionPlans" ("Id", "ApiAccessEnabled", "CreatedAt", "Description", "FileUploadEnabled", "MaxTokens", "Name", "PriceMonthly", "PriceYearly", "PrioritySupport", "UpdatedAt")
VALUES ('33333333-3333-3333-3333-333333333333', 1, '2026-07-18 08:20:02.3872528', 'For growing businesses', 1, 200000, 'Pro', '29.99', '299.99', 1, '2026-07-18 08:20:02.387253');
SELECT changes();

INSERT INTO "SubscriptionPlans" ("Id", "ApiAccessEnabled", "CreatedAt", "Description", "FileUploadEnabled", "MaxTokens", "Name", "PriceMonthly", "PriceYearly", "PrioritySupport", "UpdatedAt")
VALUES ('44444444-4444-4444-4444-444444444444', 1, '2026-07-18 08:20:02.3872543', 'Custom deployment and SLA', 1, 1000000, 'Enterprise', '99.99', '999.99', 1, '2026-07-18 08:20:02.3872545');
SELECT changes();


CREATE INDEX "IX_Conversations_UserId" ON "Conversations" ("UserId");

CREATE INDEX "IX_Messages_ConversationId" ON "Messages" ("ConversationId");

CREATE INDEX "IX_UploadedDocuments_UserId" ON "UploadedDocuments" ("UserId");

CREATE INDEX "IX_UploadedImages_UserId" ON "UploadedImages" ("UserId");

CREATE UNIQUE INDEX "IX_Users_Email" ON "Users" ("Email");

INSERT INTO "__EFMigrationsHistory" ("MigrationId", "ProductVersion")
VALUES ('20260718082005_InitialCreate', '9.0.0');

COMMIT;

