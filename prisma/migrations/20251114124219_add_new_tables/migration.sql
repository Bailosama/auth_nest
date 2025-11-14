-- DropIndex
DROP INDEX "Order_userId_key";

-- AlterTable
ALTER TABLE "CartItem" ADD COLUMN     "quantity" INTEGER NOT NULL DEFAULT 1;
