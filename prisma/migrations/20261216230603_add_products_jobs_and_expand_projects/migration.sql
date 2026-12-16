-- CreateEnum
CREATE TYPE "ProjectLifecycleStatus" AS ENUM ('LIVE', 'DELIVERED', 'IN_DEVELOPMENT', 'ACADEMIC_PROTOTYPE', 'ARCHIVED_PROJECT', 'CONCEPT');
CREATE TYPE "ProjectEngagementType" AS ENUM ('CLIENT_PROJECT', 'COLLABORATIVE_PROJECT', 'INDEPENDENT_PROJECT', 'ACADEMIC_PROJECT', 'ARCHIVED_PROJECT');
CREATE TYPE "ProductSource" AS ENUM ('KIREGHA', 'SPONSOR_COLLAB');
CREATE TYPE "JobStatus" AS ENUM ('DRAFT', 'OPEN', 'CLOSED', 'ARCHIVED');

-- Extend existing project records without discarding their publication or content.
ALTER TABLE "Project"
  ALTER COLUMN "technologies" SET DEFAULT ARRAY[]::TEXT[],
  ALTER COLUMN "images" SET DEFAULT ARRAY[]::TEXT[],
  ALTER COLUMN "outcomes" SET DEFAULT ARRAY[]::TEXT[];

ALTER TABLE "Project"
  ADD COLUMN "period" TEXT,
  ADD COLUMN "role" TEXT,
  ADD COLUMN "lifecycleStatus" "ProjectLifecycleStatus" NOT NULL DEFAULT 'CONCEPT',
  ADD COLUMN "engagementType" "ProjectEngagementType" NOT NULL DEFAULT 'INDEPENDENT_PROJECT',
  ADD COLUMN "context" TEXT,
  ADD COLUMN "constraints" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  ADD COLUMN "responsibilities" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  ADD COLUMN "architecture" TEXT,
  ADD COLUMN "decisions" JSONB NOT NULL DEFAULT '[]',
  ADD COLUMN "implementationSteps" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  ADD COLUMN "completedWork" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  ADD COLUMN "remainingWork" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  ADD COLUMN "lessons" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  ADD COLUMN "highlights" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  ADD COLUMN "githubUrl" TEXT,
  ADD COLUMN "coverImageUrl" TEXT,
  ADD COLUMN "gallery" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];

-- Navigation supports nested menus.
ALTER TABLE "NavigationItem"
  ADD COLUMN "openInNewTab" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN "parentId" TEXT;

CREATE INDEX "NavigationItem_parentId_position_idx"
  ON "NavigationItem"("parentId", "position");

ALTER TABLE "NavigationItem"
  ADD CONSTRAINT "NavigationItem_parentId_fkey"
  FOREIGN KEY ("parentId") REFERENCES "NavigationItem"("id")
  ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "Product" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "source" "ProductSource" NOT NULL,
  "category" TEXT,
  "tagline" TEXT,
  "summary" TEXT,
  "description" TEXT,
  "targetAudience" TEXT,
  "features" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "benefits" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "technologies" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "partnerName" TEXT,
  "partnerWebsite" TEXT,
  "relationshipLabel" TEXT,
  "logoUrl" TEXT,
  "coverImageUrl" TEXT,
  "gallery" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "productUrl" TEXT,
  "demoUrl" TEXT,
  "pricingLabel" TEXT,
  "ctaLabel" TEXT,
  "ctaUrl" TEXT,
  "status" "PublishStatus" NOT NULL DEFAULT 'DRAFT',
  "visible" BOOLEAN NOT NULL DEFAULT true,
  "featured" BOOLEAN NOT NULL DEFAULT false,
  "position" INTEGER NOT NULL DEFAULT 0,
  "seoTitle" TEXT,
  "seoDescription" TEXT,
  "ogImage" TEXT,
  "noIndex" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Product_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "Product_slug_key" ON "Product"("slug");
CREATE INDEX "Product_status_visible_featured_position_idx" ON "Product"("status", "visible", "featured", "position");
CREATE INDEX "Product_source_idx" ON "Product"("source");

CREATE TABLE "Job" (
  "id" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "department" TEXT,
  "positionLevel" TEXT,
  "employmentType" TEXT,
  "workplaceType" TEXT,
  "location" TEXT,
  "experienceLevel" TEXT,
  "positionsAvailable" INTEGER NOT NULL DEFAULT 1,
  "summary" TEXT,
  "description" TEXT,
  "responsibilities" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "requirements" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "preferredQualifications" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "skills" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "benefits" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "salaryRange" TEXT,
  "applicationDeadline" TIMESTAMP(3),
  "applicationEmail" TEXT,
  "applicationUrl" TEXT,
  "applicationInstructions" TEXT,
  "status" "JobStatus" NOT NULL DEFAULT 'DRAFT',
  "featured" BOOLEAN NOT NULL DEFAULT false,
  "position" INTEGER NOT NULL DEFAULT 0,
  "seoTitle" TEXT,
  "seoDescription" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Job_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "Job_slug_key" ON "Job"("slug");
CREATE INDEX "Job_status_featured_position_idx" ON "Job"("status", "featured", "position");
CREATE INDEX "Job_department_idx" ON "Job"("department");
CREATE INDEX "Job_applicationDeadline_idx" ON "Job"("applicationDeadline");
