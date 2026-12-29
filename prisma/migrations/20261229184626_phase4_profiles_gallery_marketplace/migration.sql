-- CreateEnum
CREATE TYPE "MemberPageType" AS ENUM ('PROFILE', 'BIO', 'PORTFOLIO', 'CONTACT');

-- CreateEnum
CREATE TYPE "BookRelationshipType" AS ENUM ('READ', 'AUTHORED', 'RECOMMENDED');

-- CreateEnum
CREATE TYPE "ServicePricingMode" AS ENUM ('FIXED', 'STARTING_AT', 'RANGE', 'REQUEST_QUOTE');

-- CreateEnum
CREATE TYPE "ServiceNegotiability" AS ENUM ('NEGOTIABLE', 'NON_NEGOTIABLE');

-- CreateEnum
CREATE TYPE "ServiceEnquiryStatus" AS ENUM ('NEW', 'CONTACTED', 'IN_PROGRESS', 'CLOSED', 'SPAM');

-- AlterTable
ALTER TABLE "NavigationItem" ADD COLUMN     "description" TEXT,
ADD COLUMN     "icon" TEXT;

-- AlterTable
ALTER TABLE "SiteSettings" ADD COLUMN     "companyEmail" TEXT,
ADD COLUMN     "companyLocation" TEXT,
ADD COLUMN     "companyPhone" TEXT,
ADD COLUMN     "companyWhatsApp" TEXT,
ADD COLUMN     "contactInstructions" TEXT,
ADD COLUMN     "defaultPaymentPlanId" TEXT,
ADD COLUMN     "galleryEnable" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "marketplaceCurrency" TEXT NOT NULL DEFAULT 'USD',
ADD COLUMN     "marketplaceEnable" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "memberProfilesEnable" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "publicProfileSettings" JSONB NOT NULL DEFAULT '{}';

-- AlterTable
ALTER TABLE "TeamMember" ADD COLUMN     "availability" TEXT,
ADD COLUMN     "coverImage" TEXT,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "founder" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "heroSubtitle" TEXT,
ADD COLUMN     "heroTitle" TEXT,
ADD COLUMN     "location" TEXT,
ADD COLUMN     "noIndex" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "ogImage" TEXT,
ADD COLUMN     "professionalHeadline" TEXT,
ADD COLUMN     "profileVisibility" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "seoDescription" TEXT,
ADD COLUMN     "seoTitle" TEXT,
ADD COLUMN     "shortBiography" TEXT,
ADD COLUMN     "slug" TEXT,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- CreateTable
CREATE TABLE "TeamMemberPage" (
    "id" TEXT NOT NULL,
    "teamMemberId" TEXT NOT NULL,
    "pageType" "MemberPageType" NOT NULL,
    "title" TEXT NOT NULL,
    "introduction" TEXT,
    "status" "PublishStatus" NOT NULL DEFAULT 'DRAFT',
    "seoTitle" TEXT,
    "seoDescription" TEXT,
    "canonicalUrl" TEXT,
    "ogImage" TEXT,
    "noIndex" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TeamMemberPage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TeamMemberPageSection" (
    "id" TEXT NOT NULL,
    "pageId" TEXT NOT NULL,
    "sectionType" TEXT NOT NULL,
    "title" TEXT,
    "subtitle" TEXT,
    "content" JSONB NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "position" INTEGER NOT NULL DEFAULT 0,
    "settings" JSONB NOT NULL DEFAULT '{}',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TeamMemberPageSection_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Expertise" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "category" TEXT,
    "description" TEXT,
    "position" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Expertise_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MemberExpertise" (
    "id" TEXT NOT NULL,
    "memberId" TEXT NOT NULL,
    "expertiseId" TEXT NOT NULL,
    "description" TEXT,
    "skillLevel" TEXT,
    "position" INTEGER NOT NULL DEFAULT 0,
    "visible" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MemberExpertise_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MemberProject" (
    "memberId" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "contributionRole" TEXT,
    "contributionDescription" TEXT,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "position" INTEGER NOT NULL DEFAULT 0,
    "visible" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "MemberProject_pkey" PRIMARY KEY ("memberId","projectId")
);

-- CreateTable
CREATE TABLE "MemberProduct" (
    "memberId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "relationshipType" TEXT NOT NULL,
    "description" TEXT,
    "position" INTEGER NOT NULL DEFAULT 0,
    "visible" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "MemberProduct_pkey" PRIMARY KEY ("memberId","productId")
);

-- CreateTable
CREATE TABLE "MemberService" (
    "memberId" TEXT NOT NULL,
    "elementId" TEXT NOT NULL,
    "contribution" TEXT,
    "position" INTEGER NOT NULL DEFAULT 0,
    "visible" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "MemberService_pkey" PRIMARY KEY ("memberId","elementId")
);

-- CreateTable
CREATE TABLE "MemberExperience" (
    "id" TEXT NOT NULL,
    "memberId" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "organization" TEXT NOT NULL,
    "location" TEXT,
    "startDate" TIMESTAMP(3),
    "endDate" TIMESTAMP(3),
    "current" BOOLEAN NOT NULL DEFAULT false,
    "description" TEXT,
    "highlights" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "position" INTEGER NOT NULL DEFAULT 0,
    "visible" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MemberExperience_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MemberEducation" (
    "id" TEXT NOT NULL,
    "memberId" TEXT NOT NULL,
    "institution" TEXT NOT NULL,
    "qualification" TEXT NOT NULL,
    "period" TEXT,
    "details" TEXT,
    "position" INTEGER NOT NULL DEFAULT 0,
    "visible" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MemberEducation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MemberCertification" (
    "id" TEXT NOT NULL,
    "memberId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "issuer" TEXT NOT NULL,
    "credentialUrl" TEXT,
    "issuedAt" TIMESTAMP(3),
    "description" TEXT,
    "position" INTEGER NOT NULL DEFAULT 0,
    "visible" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MemberCertification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Book" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "author" TEXT,
    "coverUrl" TEXT,
    "linkUrl" TEXT,
    "isbn" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Book_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MemberBook" (
    "memberId" TEXT NOT NULL,
    "bookId" TEXT NOT NULL,
    "relationshipType" "BookRelationshipType" NOT NULL,
    "note" TEXT,
    "position" INTEGER NOT NULL DEFAULT 0,
    "visible" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "MemberBook_pkey" PRIMARY KEY ("memberId","bookId","relationshipType")
);

-- CreateTable
CREATE TABLE "MemberMilestone" (
    "id" TEXT NOT NULL,
    "memberId" TEXT NOT NULL,
    "year" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "position" INTEGER NOT NULL DEFAULT 0,
    "visible" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "MemberMilestone_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MemberValue" (
    "id" TEXT NOT NULL,
    "memberId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "position" INTEGER NOT NULL DEFAULT 0,
    "visible" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "MemberValue_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MemberChannel" (
    "id" TEXT NOT NULL,
    "memberId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "icon" TEXT,
    "public" BOOLEAN NOT NULL DEFAULT true,
    "position" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "MemberChannel_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MemberLink" (
    "id" TEXT NOT NULL,
    "memberId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "position" INTEGER NOT NULL DEFAULT 0,
    "visible" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "MemberLink_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GalleryCategory" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "position" INTEGER NOT NULL DEFAULT 0,
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GalleryCategory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GalleryAlbum" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "categoryId" TEXT,
    "date" TIMESTAMP(3),
    "location" TEXT,
    "coverMediaAssetId" TEXT,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "status" "PublishStatus" NOT NULL DEFAULT 'DRAFT',
    "visible" BOOLEAN NOT NULL DEFAULT true,
    "position" INTEGER NOT NULL DEFAULT 0,
    "seoTitle" TEXT,
    "seoDescription" TEXT,
    "ogImage" TEXT,
    "noIndex" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GalleryAlbum_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GalleryItem" (
    "id" TEXT NOT NULL,
    "albumId" TEXT NOT NULL,
    "mediaAssetId" TEXT NOT NULL,
    "title" TEXT,
    "caption" TEXT,
    "altText" TEXT,
    "categoryId" TEXT,
    "capturedAt" TIMESTAMP(3),
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "position" INTEGER NOT NULL DEFAULT 0,
    "consentConfirmed" BOOLEAN NOT NULL DEFAULT false,
    "rightsConfirmed" BOOLEAN NOT NULL DEFAULT false,
    "projectId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GalleryItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GalleryItemMember" (
    "itemId" TEXT NOT NULL,
    "memberId" TEXT NOT NULL,

    CONSTRAINT "GalleryItemMember_pkey" PRIMARY KEY ("itemId","memberId")
);

-- CreateTable
CREATE TABLE "ServicePaymentPlan" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "isDefault" BOOLEAN NOT NULL DEFAULT false,
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "position" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ServicePaymentPlan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ServicePaymentMilestone" (
    "id" TEXT NOT NULL,
    "paymentPlanId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "percentage" INTEGER NOT NULL,
    "description" TEXT,
    "isConditionalDiscount" BOOLEAN NOT NULL DEFAULT false,
    "conditionText" TEXT,
    "position" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "ServicePaymentMilestone_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ServiceOffer" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "elementServiceId" TEXT NOT NULL,
    "shortDescription" TEXT NOT NULL,
    "description" TEXT,
    "scope" TEXT,
    "deliverables" TEXT[],
    "requirements" TEXT[],
    "process" TEXT[],
    "estimatedDuration" TEXT,
    "category" TEXT,
    "coverImage" TEXT,
    "gallery" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "currency" TEXT NOT NULL DEFAULT 'USD',
    "pricingMode" "ServicePricingMode" NOT NULL,
    "priceAmount" DECIMAL(12,2),
    "minimumPrice" DECIMAL(12,2),
    "maximumPrice" DECIMAL(12,2),
    "negotiability" "ServiceNegotiability" NOT NULL DEFAULT 'NEGOTIABLE',
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "status" "PublishStatus" NOT NULL DEFAULT 'DRAFT',
    "visible" BOOLEAN NOT NULL DEFAULT true,
    "position" INTEGER NOT NULL DEFAULT 0,
    "seoTitle" TEXT,
    "seoDescription" TEXT,
    "ogImage" TEXT,
    "noIndex" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ServiceOffer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ServiceEnquiry" (
    "id" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "companyName" TEXT,
    "offerId" TEXT NOT NULL,
    "projectDescription" TEXT NOT NULL,
    "expectedBudget" TEXT,
    "preferredMethod" TEXT NOT NULL,
    "status" "ServiceEnquiryStatus" NOT NULL DEFAULT 'NEW',
    "internalNotes" TEXT,
    "ipHash" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ServiceEnquiry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_ServiceOfferToServicePaymentPlan" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_ServiceOfferToServicePaymentPlan_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "TeamMemberPage_status_idx" ON "TeamMemberPage"("status");

-- CreateIndex
CREATE UNIQUE INDEX "TeamMemberPage_teamMemberId_pageType_key" ON "TeamMemberPage"("teamMemberId", "pageType");

-- CreateIndex
CREATE INDEX "TeamMemberPageSection_pageId_position_idx" ON "TeamMemberPageSection"("pageId", "position");

-- CreateIndex
CREATE UNIQUE INDEX "Expertise_name_key" ON "Expertise"("name");

-- CreateIndex
CREATE INDEX "MemberExpertise_memberId_position_idx" ON "MemberExpertise"("memberId", "position");

-- CreateIndex
CREATE UNIQUE INDEX "MemberExpertise_memberId_expertiseId_key" ON "MemberExpertise"("memberId", "expertiseId");

-- CreateIndex
CREATE INDEX "MemberProject_memberId_position_idx" ON "MemberProject"("memberId", "position");

-- CreateIndex
CREATE INDEX "MemberProduct_memberId_position_idx" ON "MemberProduct"("memberId", "position");

-- CreateIndex
CREATE INDEX "MemberService_memberId_position_idx" ON "MemberService"("memberId", "position");

-- CreateIndex
CREATE INDEX "MemberExperience_memberId_position_idx" ON "MemberExperience"("memberId", "position");

-- CreateIndex
CREATE INDEX "MemberEducation_memberId_position_idx" ON "MemberEducation"("memberId", "position");

-- CreateIndex
CREATE INDEX "MemberCertification_memberId_position_idx" ON "MemberCertification"("memberId", "position");

-- CreateIndex
CREATE UNIQUE INDEX "Book_title_author_key" ON "Book"("title", "author");

-- CreateIndex
CREATE INDEX "MemberBook_memberId_position_idx" ON "MemberBook"("memberId", "position");

-- CreateIndex
CREATE INDEX "MemberMilestone_memberId_position_idx" ON "MemberMilestone"("memberId", "position");

-- CreateIndex
CREATE INDEX "MemberValue_memberId_position_idx" ON "MemberValue"("memberId", "position");

-- CreateIndex
CREATE INDEX "MemberChannel_memberId_position_idx" ON "MemberChannel"("memberId", "position");

-- CreateIndex
CREATE INDEX "MemberLink_memberId_position_idx" ON "MemberLink"("memberId", "position");

-- CreateIndex
CREATE UNIQUE INDEX "GalleryCategory_name_key" ON "GalleryCategory"("name");

-- CreateIndex
CREATE UNIQUE INDEX "GalleryCategory_slug_key" ON "GalleryCategory"("slug");

-- CreateIndex
CREATE INDEX "GalleryCategory_enabled_position_idx" ON "GalleryCategory"("enabled", "position");

-- CreateIndex
CREATE UNIQUE INDEX "GalleryAlbum_slug_key" ON "GalleryAlbum"("slug");

-- CreateIndex
CREATE INDEX "GalleryAlbum_status_visible_position_idx" ON "GalleryAlbum"("status", "visible", "position");

-- CreateIndex
CREATE INDEX "GalleryAlbum_categoryId_date_idx" ON "GalleryAlbum"("categoryId", "date");

-- CreateIndex
CREATE INDEX "GalleryItem_albumId_position_idx" ON "GalleryItem"("albumId", "position");

-- CreateIndex
CREATE INDEX "GalleryItem_published_featured_capturedAt_idx" ON "GalleryItem"("published", "featured", "capturedAt");

-- CreateIndex
CREATE INDEX "GalleryItem_categoryId_idx" ON "GalleryItem"("categoryId");

-- CreateIndex
CREATE INDEX "GalleryItem_projectId_idx" ON "GalleryItem"("projectId");

-- CreateIndex
CREATE INDEX "GalleryItemMember_memberId_idx" ON "GalleryItemMember"("memberId");

-- CreateIndex
CREATE INDEX "ServicePaymentPlan_enabled_position_idx" ON "ServicePaymentPlan"("enabled", "position");

-- CreateIndex
CREATE INDEX "ServicePaymentMilestone_paymentPlanId_position_idx" ON "ServicePaymentMilestone"("paymentPlanId", "position");

-- CreateIndex
CREATE UNIQUE INDEX "ServiceOffer_slug_key" ON "ServiceOffer"("slug");

-- CreateIndex
CREATE INDEX "ServiceOffer_status_visible_featured_position_idx" ON "ServiceOffer"("status", "visible", "featured", "position");

-- CreateIndex
CREATE INDEX "ServiceOffer_elementServiceId_category_idx" ON "ServiceOffer"("elementServiceId", "category");

-- CreateIndex
CREATE INDEX "ServiceOffer_currency_minimumPrice_maximumPrice_idx" ON "ServiceOffer"("currency", "minimumPrice", "maximumPrice");

-- CreateIndex
CREATE INDEX "ServiceEnquiry_status_createdAt_idx" ON "ServiceEnquiry"("status", "createdAt");

-- CreateIndex
CREATE INDEX "ServiceEnquiry_offerId_idx" ON "ServiceEnquiry"("offerId");

-- CreateIndex
CREATE INDEX "_ServiceOfferToServicePaymentPlan_B_index" ON "_ServiceOfferToServicePaymentPlan"("B");

-- CreateIndex
CREATE UNIQUE INDEX "TeamMember_slug_key" ON "TeamMember"("slug");

-- CreateIndex
CREATE INDEX "TeamMember_published_profileVisibility_position_idx" ON "TeamMember"("published", "profileVisibility", "position");

-- AddForeignKey
ALTER TABLE "TeamMemberPage" ADD CONSTRAINT "TeamMemberPage_teamMemberId_fkey" FOREIGN KEY ("teamMemberId") REFERENCES "TeamMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TeamMemberPageSection" ADD CONSTRAINT "TeamMemberPageSection_pageId_fkey" FOREIGN KEY ("pageId") REFERENCES "TeamMemberPage"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MemberExpertise" ADD CONSTRAINT "MemberExpertise_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "TeamMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MemberExpertise" ADD CONSTRAINT "MemberExpertise_expertiseId_fkey" FOREIGN KEY ("expertiseId") REFERENCES "Expertise"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MemberProject" ADD CONSTRAINT "MemberProject_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "TeamMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MemberProject" ADD CONSTRAINT "MemberProject_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MemberProduct" ADD CONSTRAINT "MemberProduct_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "TeamMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MemberProduct" ADD CONSTRAINT "MemberProduct_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MemberService" ADD CONSTRAINT "MemberService_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "TeamMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MemberService" ADD CONSTRAINT "MemberService_elementId_fkey" FOREIGN KEY ("elementId") REFERENCES "ElementService"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MemberExperience" ADD CONSTRAINT "MemberExperience_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "TeamMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MemberEducation" ADD CONSTRAINT "MemberEducation_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "TeamMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MemberCertification" ADD CONSTRAINT "MemberCertification_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "TeamMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MemberBook" ADD CONSTRAINT "MemberBook_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "TeamMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MemberBook" ADD CONSTRAINT "MemberBook_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "Book"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MemberMilestone" ADD CONSTRAINT "MemberMilestone_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "TeamMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MemberValue" ADD CONSTRAINT "MemberValue_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "TeamMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MemberChannel" ADD CONSTRAINT "MemberChannel_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "TeamMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MemberLink" ADD CONSTRAINT "MemberLink_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "TeamMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GalleryAlbum" ADD CONSTRAINT "GalleryAlbum_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "GalleryCategory"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GalleryAlbum" ADD CONSTRAINT "GalleryAlbum_coverMediaAssetId_fkey" FOREIGN KEY ("coverMediaAssetId") REFERENCES "MediaAsset"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GalleryItem" ADD CONSTRAINT "GalleryItem_albumId_fkey" FOREIGN KEY ("albumId") REFERENCES "GalleryAlbum"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GalleryItem" ADD CONSTRAINT "GalleryItem_mediaAssetId_fkey" FOREIGN KEY ("mediaAssetId") REFERENCES "MediaAsset"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GalleryItem" ADD CONSTRAINT "GalleryItem_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "GalleryCategory"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GalleryItem" ADD CONSTRAINT "GalleryItem_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GalleryItemMember" ADD CONSTRAINT "GalleryItemMember_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "GalleryItem"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GalleryItemMember" ADD CONSTRAINT "GalleryItemMember_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "TeamMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ServicePaymentMilestone" ADD CONSTRAINT "ServicePaymentMilestone_paymentPlanId_fkey" FOREIGN KEY ("paymentPlanId") REFERENCES "ServicePaymentPlan"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ServiceOffer" ADD CONSTRAINT "ServiceOffer_elementServiceId_fkey" FOREIGN KEY ("elementServiceId") REFERENCES "ElementService"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ServiceEnquiry" ADD CONSTRAINT "ServiceEnquiry_offerId_fkey" FOREIGN KEY ("offerId") REFERENCES "ServiceOffer"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ServiceOfferToServicePaymentPlan" ADD CONSTRAINT "_ServiceOfferToServicePaymentPlan_A_fkey" FOREIGN KEY ("A") REFERENCES "ServiceOffer"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ServiceOfferToServicePaymentPlan" ADD CONSTRAINT "_ServiceOfferToServicePaymentPlan_B_fkey" FOREIGN KEY ("B") REFERENCES "ServicePaymentPlan"("id") ON DELETE CASCADE ON UPDATE CASCADE;

