// Database disabled for Cloudflare Pages static export
// Prisma/SQLite requires a persistent filesystem which is not available on Cloudflare Pages
// If you need a database, consider using Cloudflare D1, Supabase, or another cloud database

/*
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db
*/

// Placeholder export to prevent import errors
export const db = null;