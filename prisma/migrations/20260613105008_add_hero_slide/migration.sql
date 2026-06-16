-- CreateTable
CREATE TABLE "HeroSlide" (
    "id" TEXT NOT NULL,
    "eyebrow" TEXT NOT NULL DEFAULT '',
    "headlineLine1" TEXT NOT NULL,
    "headlineLine2" TEXT NOT NULL DEFAULT '',
    "headlineLine3" TEXT NOT NULL DEFAULT '',
    "highlightLine" INTEGER NOT NULL DEFAULT 1,
    "subtitle" TEXT NOT NULL DEFAULT '',
    "primaryBtnText" TEXT NOT NULL,
    "primaryBtnHref" TEXT NOT NULL,
    "secondaryBtnText" TEXT,
    "secondaryBtnHref" TEXT,
    "imageUrl" TEXT,
    "imagePublicId" TEXT,
    "imageAlt" TEXT NOT NULL DEFAULT '',
    "trust" TEXT NOT NULL DEFAULT '',
    "stat" TEXT NOT NULL DEFAULT '',
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HeroSlide_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "HeroSlide_sortOrder_idx" ON "HeroSlide"("sortOrder");

-- CreateIndex
CREATE INDEX "HeroSlide_isActive_idx" ON "HeroSlide"("isActive");
