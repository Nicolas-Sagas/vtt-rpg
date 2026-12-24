-- CreateEnum
CREATE TYPE "Role" AS ENUM ('PLAYER', 'MASTER', 'ADMIN');

-- CreateTable
CREATE TABLE "Personagem" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "origem" TEXT NOT NULL,
    "classe" TEXT NOT NULL,
    "nivel" INTEGER NOT NULL DEFAULT 1,
    "forca" INTEGER NOT NULL DEFAULT 1,
    "agilidade" INTEGER NOT NULL DEFAULT 1,
    "intelecto" INTEGER NOT NULL DEFAULT 1,
    "vigor" INTEGER NOT NULL DEFAULT 1,
    "presenca" INTEGER NOT NULL DEFAULT 1,
    "pvAtual" INTEGER NOT NULL DEFAULT 10,
    "pvMax" INTEGER NOT NULL DEFAULT 10,
    "manaAtual" INTEGER NOT NULL DEFAULT 10,
    "manaMax" INTEGER NOT NULL DEFAULT 10,
    "peAtual" INTEGER NOT NULL DEFAULT 10,
    "peMax" INTEGER NOT NULL DEFAULT 10,
    "defesa" INTEGER NOT NULL DEFAULT 10,
    "esquiva" INTEGER NOT NULL DEFAULT 0,
    "protecao" INTEGER NOT NULL DEFAULT 0,
    "dadosExtras" TEXT NOT NULL DEFAULT '{}',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Personagem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Monstro" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "nd" TEXT NOT NULL,
    "tipo" TEXT NOT NULL,
    "forca" INTEGER NOT NULL DEFAULT 1,
    "agilidade" INTEGER NOT NULL DEFAULT 1,
    "intelecto" INTEGER NOT NULL DEFAULT 1,
    "pvAtual" INTEGER NOT NULL DEFAULT 10,
    "pvMax" INTEGER NOT NULL DEFAULT 10,
    "defesa" INTEGER NOT NULL DEFAULT 10,
    "dadosExtras" TEXT NOT NULL DEFAULT '{}',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Monstro_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Condicao" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "tier" TEXT NOT NULL,
    "custoPM" INTEGER NOT NULL,
    "tipo" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Condicao_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Efeito" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "key" TEXT,
    "regra" TEXT NOT NULL,
    "custoFixo" INTEGER NOT NULL DEFAULT 0,
    "multiplicador" INTEGER NOT NULL DEFAULT 0,
    "unidade" TEXT NOT NULL DEFAULT '',
    "maxPM" INTEGER NOT NULL DEFAULT 99,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Efeito_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Talento" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Talento_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Item" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "peso" TEXT NOT NULL DEFAULT '1',
    "valor" TEXT NOT NULL DEFAULT 'T$ 0',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Item_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PersonagemItem" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "peso" TEXT NOT NULL,
    "valor" TEXT NOT NULL,
    "quantidade" INTEGER NOT NULL DEFAULT 1,
    "personagemId" TEXT NOT NULL,

    CONSTRAINT "PersonagemItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PersonagemTalento" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "personagemId" TEXT NOT NULL,

    CONSTRAINT "PersonagemTalento_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PersonagemCondicao" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "tier" TEXT NOT NULL,
    "personagemId" TEXT NOT NULL,

    CONSTRAINT "PersonagemCondicao_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "emailVerified" TIMESTAMP(3),
    "image" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Account" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "providerAccountId" TEXT NOT NULL,
    "passwordHash" TEXT,

    CONSTRAINT "Account_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Session" (
    "id" TEXT NOT NULL,
    "sessionToken" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Campaign" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "joinCode" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "dungeonMasterId" TEXT NOT NULL,

    CONSTRAINT "Campaign_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Character" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "imageUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "sheetData" JSONB NOT NULL,
    "userId" TEXT NOT NULL,
    "campaignId" TEXT,

    CONSTRAINT "Character_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Account_provider_providerAccountId_key" ON "Account"("provider", "providerAccountId");

-- CreateIndex
CREATE UNIQUE INDEX "Session_sessionToken_key" ON "Session"("sessionToken");

-- CreateIndex
CREATE UNIQUE INDEX "Campaign_joinCode_key" ON "Campaign"("joinCode");

-- AddForeignKey
ALTER TABLE "PersonagemItem" ADD CONSTRAINT "PersonagemItem_personagemId_fkey" FOREIGN KEY ("personagemId") REFERENCES "Personagem"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PersonagemTalento" ADD CONSTRAINT "PersonagemTalento_personagemId_fkey" FOREIGN KEY ("personagemId") REFERENCES "Personagem"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PersonagemCondicao" ADD CONSTRAINT "PersonagemCondicao_personagemId_fkey" FOREIGN KEY ("personagemId") REFERENCES "Personagem"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Account" ADD CONSTRAINT "Account_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Session" ADD CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Campaign" ADD CONSTRAINT "Campaign_dungeonMasterId_fkey" FOREIGN KEY ("dungeonMasterId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Character" ADD CONSTRAINT "Character_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Character" ADD CONSTRAINT "Character_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "Campaign"("id") ON DELETE SET NULL ON UPDATE CASCADE;

