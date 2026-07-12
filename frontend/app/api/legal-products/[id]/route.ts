import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'
import { createAuthResponse, createNotFoundResponse, createErrorResponse } from '@/lib/auth'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const productId = parseInt(id, 10)

    if (isNaN(productId)) {
      return createNotFoundResponse('ID produk hukum tidak valid')
    }

    const product = await prisma.legalProduct.findFirst({
      where: {
        id: productId,
        status: 'published',
        deletedAt: null,
      },
    })

    if (!product) {
      return createNotFoundResponse('Produk hukum tidak ditemukan')
    }

    return createAuthResponse(product)
  } catch {
    return createErrorResponse('Gagal mengambil data produk hukum', 500)
  }
}
