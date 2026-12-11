-- CreateEnum
CREATE TYPE "Place" AS ENUM ('FIRST', 'SECOND', 'THIRD', 'FOURTH');

-- CreateTable
CREATE TABLE "Player" (
    "name" TEXT NOT NULL,

    CONSTRAINT "Player_pkey" PRIMARY KEY ("name")
);

-- CreateTable
CREATE TABLE "Record" (
    "id" TEXT NOT NULL,
    "firstPlacePoint" INTEGER NOT NULL,
    "secondPlacePoint" INTEGER NOT NULL,
    "thirdPlacePoint" INTEGER NOT NULL,
    "fourthPlacePoint" INTEGER NOT NULL,

    CONSTRAINT "Record_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RecordsToPlayers" (
    "recordId" TEXT NOT NULL,
    "playerName" TEXT NOT NULL,
    "place" "Place" NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "RecordsToPlayers_recordId_playerName_key" ON "RecordsToPlayers"("recordId", "playerName");

-- AddForeignKey
ALTER TABLE "RecordsToPlayers" ADD CONSTRAINT "RecordsToPlayers_recordId_fkey" FOREIGN KEY ("recordId") REFERENCES "Record"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RecordsToPlayers" ADD CONSTRAINT "RecordsToPlayers_playerName_fkey" FOREIGN KEY ("playerName") REFERENCES "Player"("name") ON DELETE RESTRICT ON UPDATE CASCADE;
