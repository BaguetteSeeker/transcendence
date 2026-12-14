import { badRequest, notFound } from '../http';
import { prisma } from '../prisma';

export const USERNAME = /^[A-Za-z0-9_]{3,30}$/;

/** Public profile: never exposes email, password hash or other private fields. */
export async function publicProfile(username: string) {
  if (!USERNAME.test(username)) throw badRequest('Invalid username');

  const user = await prisma.user.findUnique({
    where: { username },
    select: {
      id: true,
      username: true,
      role: true,
      bio: true,
      avatarPath: true,
      walletAddress: true,
      createdAt: true,
      _count: { select: { products: true } },
    },
  });
  if (!user) throw notFound('User not found');

  return {
    id: user.id,
    username: user.username,
    role: user.role,
    bio: user.bio,
    avatarUrl: user.avatarPath ? `/api/uploads/${user.avatarPath}` : null,
    walletAddress: user.walletAddress, // public on-chain anyway
    memberSince: user.createdAt.toISOString(),
    productCount: user._count.products,
  };
}
