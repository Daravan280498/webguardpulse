-- CreateEnum
CREATE TYPE "AuditStatus" AS ENUM ('QUEUED', 'CRAWLING', 'AUDITING', 'COMPLETED', 'FAILED');

-- CreateEnum
CREATE TYPE "IssueSeverity" AS ENUM ('CRITICAL', 'HIGH', 'MEDIUM', 'LOW');

-- CreateEnum
CREATE TYPE "CheckStatus" AS ENUM ('PASSED', 'FAILED', 'WARNING', 'NOT_CHECKED');

-- CreateEnum
CREATE TYPE "LinkType" AS ENUM ('INTERNAL', 'EXTERNAL');

-- CreateEnum
CREATE TYPE "DeviceFormFactor" AS ENUM ('DESKTOP', 'MOBILE');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "companyName" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Website" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "domain" TEXT NOT NULL,
    "baseUrl" TEXT NOT NULL,
    "name" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Website_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Audit" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "websiteId" TEXT NOT NULL,
    "targetUrl" TEXT NOT NULL,
    "status" "AuditStatus" NOT NULL DEFAULT 'QUEUED',
    "progress" INTEGER NOT NULL DEFAULT 0,
    "currentStage" TEXT NOT NULL DEFAULT 'Initializing',
    "errorMessage" TEXT,
    "maxPages" INTEGER NOT NULL DEFAULT 25,
    "maxDepth" INTEGER NOT NULL DEFAULT 3,
    "pagesDiscovered" INTEGER NOT NULL DEFAULT 0,
    "pagesCrawled" INTEGER NOT NULL DEFAULT 0,
    "crawlDurationMs" INTEGER,
    "overallScore" DOUBLE PRECISION,
    "seoScore" DOUBLE PRECISION,
    "performanceScore" DOUBLE PRECISION,
    "technicalSeoScore" DOUBLE PRECISION,
    "accessibilityScore" DOUBLE PRECISION,
    "linkHealthScore" DOUBLE PRECISION,
    "criticalIssuesCount" INTEGER NOT NULL DEFAULT 0,
    "highIssuesCount" INTEGER NOT NULL DEFAULT 0,
    "mediumIssuesCount" INTEGER NOT NULL DEFAULT 0,
    "lowIssuesCount" INTEGER NOT NULL DEFAULT 0,
    "startedAt" TIMESTAMP(3),
    "completedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Audit_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CrawledPage" (
    "id" TEXT NOT NULL,
    "auditId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "normalizedUrl" TEXT NOT NULL,
    "depth" INTEGER NOT NULL DEFAULT 0,
    "statusCode" INTEGER,
    "redirectChain" JSONB,
    "contentType" TEXT,
    "responseTimeMs" INTEGER,
    "pageSizeBytes" INTEGER,
    "title" TEXT,
    "metaDescription" TEXT,
    "canonicalUrl" TEXT,
    "robotsMeta" TEXT,
    "xRobotsTag" TEXT,
    "h1Tags" TEXT[],
    "h2Count" INTEGER NOT NULL DEFAULT 0,
    "wordCount" INTEGER NOT NULL DEFAULT 0,
    "imagesTotal" INTEGER NOT NULL DEFAULT 0,
    "imagesMissingAlt" INTEGER NOT NULL DEFAULT 0,
    "internalLinks" INTEGER NOT NULL DEFAULT 0,
    "externalLinks" INTEGER NOT NULL DEFAULT 0,
    "hasViewport" BOOLEAN NOT NULL DEFAULT false,
    "hasLangAttr" BOOLEAN NOT NULL DEFAULT false,
    "jsonLdValid" BOOLEAN,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CrawledPage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SEOIssue" (
    "id" TEXT NOT NULL,
    "auditId" TEXT NOT NULL,
    "crawledPageId" TEXT,
    "category" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "affectedUrl" TEXT NOT NULL,
    "severity" "IssueSeverity" NOT NULL,
    "explanation" TEXT NOT NULL,
    "recommendation" TEXT NOT NULL,
    "isInconclusive" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SEOIssue_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BrokenLink" (
    "id" TEXT NOT NULL,
    "auditId" TEXT NOT NULL,
    "sourceUrl" TEXT NOT NULL,
    "destinationUrl" TEXT NOT NULL,
    "anchorText" TEXT,
    "statusCode" INTEGER,
    "errorReason" TEXT,
    "linkType" "LinkType" NOT NULL,
    "redirectCount" INTEGER NOT NULL DEFAULT 0,
    "severity" "IssueSeverity" NOT NULL,
    "recommendation" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "BrokenLink_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PerformanceResult" (
    "id" TEXT NOT NULL,
    "auditId" TEXT NOT NULL,
    "testedUrl" TEXT NOT NULL,
    "formFactor" "DeviceFormFactor" NOT NULL,
    "performanceScore" DOUBLE PRECISION,
    "accessibilityScore" DOUBLE PRECISION,
    "bestPracticesScore" DOUBLE PRECISION,
    "seoScore" DOUBLE PRECISION,
    "fcpMs" DOUBLE PRECISION,
    "lcpMs" DOUBLE PRECISION,
    "speedIndexMs" DOUBLE PRECISION,
    "tbtMs" DOUBLE PRECISION,
    "cls" DOUBLE PRECISION,
    "pageWeightBytes" INTEGER,
    "networkRequests" INTEGER,
    "opportunities" JSONB,
    "diagnostics" JSONB,
    "disclaimer" TEXT NOT NULL DEFAULT 'Performance scores vary based on network latency, server load, and simulated device CPU throttling.',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PerformanceResult_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TechnicalSEOResult" (
    "id" TEXT NOT NULL,
    "auditId" TEXT NOT NULL,
    "checkKey" TEXT NOT NULL,
    "checkName" TEXT NOT NULL,
    "status" "CheckStatus" NOT NULL,
    "details" TEXT NOT NULL,
    "explanation" TEXT NOT NULL,
    "recommendation" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TechnicalSEOResult_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AccessibilityIssue" (
    "id" TEXT NOT NULL,
    "auditId" TEXT NOT NULL,
    "testedUrl" TEXT NOT NULL,
    "ruleId" TEXT NOT NULL,
    "impact" "IssueSeverity" NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "affectedElements" JSONB NOT NULL,
    "nodesCount" INTEGER NOT NULL DEFAULT 1,
    "recommendation" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AccessibilityIssue_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AuditHistory" (
    "id" TEXT NOT NULL,
    "websiteId" TEXT NOT NULL,
    "auditId" TEXT NOT NULL,
    "overallScore" DOUBLE PRECISION NOT NULL,
    "seoScore" DOUBLE PRECISION NOT NULL,
    "performanceScore" DOUBLE PRECISION NOT NULL,
    "technicalSeoScore" DOUBLE PRECISION NOT NULL,
    "accessibilityScore" DOUBLE PRECISION NOT NULL,
    "linkHealthScore" DOUBLE PRECISION NOT NULL,
    "pagesCrawled" INTEGER NOT NULL,
    "totalIssues" INTEGER NOT NULL,
    "recordedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AuditHistory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Report" (
    "id" TEXT NOT NULL,
    "auditId" TEXT NOT NULL,
    "shareToken" TEXT NOT NULL,
    "isPublic" BOOLEAN NOT NULL DEFAULT false,
    "expiresAt" TIMESTAMP(3),
    "summaryJson" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Report_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "User_email_idx" ON "User"("email");

-- CreateIndex
CREATE INDEX "Website_userId_idx" ON "Website"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Website_userId_domain_key" ON "Website"("userId", "domain");

-- CreateIndex
CREATE INDEX "Audit_userId_createdAt_idx" ON "Audit"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "Audit_websiteId_idx" ON "Audit"("websiteId");

-- CreateIndex
CREATE INDEX "Audit_status_idx" ON "Audit"("status");

-- CreateIndex
CREATE INDEX "CrawledPage_auditId_idx" ON "CrawledPage"("auditId");

-- CreateIndex
CREATE UNIQUE INDEX "CrawledPage_auditId_normalizedUrl_key" ON "CrawledPage"("auditId", "normalizedUrl");

-- CreateIndex
CREATE INDEX "SEOIssue_auditId_severity_idx" ON "SEOIssue"("auditId", "severity");

-- CreateIndex
CREATE INDEX "BrokenLink_auditId_linkType_idx" ON "BrokenLink"("auditId", "linkType");

-- CreateIndex
CREATE INDEX "PerformanceResult_auditId_formFactor_idx" ON "PerformanceResult"("auditId", "formFactor");

-- CreateIndex
CREATE INDEX "TechnicalSEOResult_auditId_idx" ON "TechnicalSEOResult"("auditId");

-- CreateIndex
CREATE INDEX "AccessibilityIssue_auditId_idx" ON "AccessibilityIssue"("auditId");

-- CreateIndex
CREATE UNIQUE INDEX "AuditHistory_auditId_key" ON "AuditHistory"("auditId");

-- CreateIndex
CREATE INDEX "AuditHistory_websiteId_recordedAt_idx" ON "AuditHistory"("websiteId", "recordedAt");

-- CreateIndex
CREATE UNIQUE INDEX "Report_auditId_key" ON "Report"("auditId");

-- CreateIndex
CREATE UNIQUE INDEX "Report_shareToken_key" ON "Report"("shareToken");

-- CreateIndex
CREATE INDEX "Report_shareToken_idx" ON "Report"("shareToken");

-- AddForeignKey
ALTER TABLE "Website" ADD CONSTRAINT "Website_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Audit" ADD CONSTRAINT "Audit_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Audit" ADD CONSTRAINT "Audit_websiteId_fkey" FOREIGN KEY ("websiteId") REFERENCES "Website"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CrawledPage" ADD CONSTRAINT "CrawledPage_auditId_fkey" FOREIGN KEY ("auditId") REFERENCES "Audit"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SEOIssue" ADD CONSTRAINT "SEOIssue_auditId_fkey" FOREIGN KEY ("auditId") REFERENCES "Audit"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SEOIssue" ADD CONSTRAINT "SEOIssue_crawledPageId_fkey" FOREIGN KEY ("crawledPageId") REFERENCES "CrawledPage"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BrokenLink" ADD CONSTRAINT "BrokenLink_auditId_fkey" FOREIGN KEY ("auditId") REFERENCES "Audit"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PerformanceResult" ADD CONSTRAINT "PerformanceResult_auditId_fkey" FOREIGN KEY ("auditId") REFERENCES "Audit"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TechnicalSEOResult" ADD CONSTRAINT "TechnicalSEOResult_auditId_fkey" FOREIGN KEY ("auditId") REFERENCES "Audit"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AccessibilityIssue" ADD CONSTRAINT "AccessibilityIssue_auditId_fkey" FOREIGN KEY ("auditId") REFERENCES "Audit"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AuditHistory" ADD CONSTRAINT "AuditHistory_websiteId_fkey" FOREIGN KEY ("websiteId") REFERENCES "Website"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AuditHistory" ADD CONSTRAINT "AuditHistory_auditId_fkey" FOREIGN KEY ("auditId") REFERENCES "Audit"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Report" ADD CONSTRAINT "Report_auditId_fkey" FOREIGN KEY ("auditId") REFERENCES "Audit"("id") ON DELETE CASCADE ON UPDATE CASCADE;
