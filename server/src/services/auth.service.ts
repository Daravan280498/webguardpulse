import { prisma } from '../config/prisma';
import { hashPassword, signAuthToken, verifyPassword } from '../utils/auth.utils';
import { LoginInput, RegisterInput, UpdateProfileInput } from '../validators/auth.validator';

export class AuthError extends Error {
  statusCode: number;
  constructor(message: string, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
  }
}

export async function registerUser(input: RegisterInput) {
  const existing = await prisma.user.findUnique({ where: { email: input.email } });
  if (existing) {
    throw new AuthError('An account with this email already exists.', 409);
  }

  const passwordHash = await hashPassword(input.password);
  const user = await prisma.user.create({
    data: {
      email: input.email,
      passwordHash,
      fullName: input.fullName,
      companyName: input.companyName || null,
    },
    select: { id: true, email: true, fullName: true, companyName: true, createdAt: true },
  });

  const token = signAuthToken(user.id, user.email);
  return { user, token };
}

export async function loginUser(input: LoginInput) {
  const userRecord = await prisma.user.findUnique({ where: { email: input.email } });
  if (!userRecord) {
    throw new AuthError('Invalid email or password.', 401);
  }

  const isValid = await verifyPassword(input.password, userRecord.passwordHash);
  if (!isValid) {
    throw new AuthError('Invalid email or password.', 401);
  }

  const token = signAuthToken(userRecord.id, userRecord.email);
  return {
    user: {
      id: userRecord.id,
      email: userRecord.email,
      fullName: userRecord.fullName,
      companyName: userRecord.companyName,
      createdAt: userRecord.createdAt,
    },
    token,
  };
}

export async function getUserById(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      fullName: true,
      companyName: true,
      createdAt: true,
      _count: { select: { websites: true, audits: true } },
    },
  });
  if (!user) throw new AuthError('User not found.', 404);
  return user;
}

export async function updateUserProfile(userId: string, input: UpdateProfileInput) {
  return prisma.user.update({
    where: { id: userId },
    data: {
      fullName: input.fullName,
      companyName: input.companyName ?? null,
    },
    select: { id: true, email: true, fullName: true, companyName: true, createdAt: true },
  });
}
import { prisma } from '../config/prisma';
import { assertSafePublicUrl, normalizeUrl } from '../utils/url.utils';
import { enqueueAuditJob } from '../jobs/audit.queue';
import { CreateAuditInput } from '../validators/auth.validator';

export async function startNewAudit(userId: string, input: CreateAuditInput) {
  const safeParsed = await assertSafePublicUrl(input.url);
  const normalizedTarget = normalizeUrl(safeParsed.toString()) || safeParsed.toString();
  const domain = safeParsed.hostname.replace(/^www\./, '').toLowerCase();

  const website = await prisma.website.upsert({
    where: {
      userId_domain: {
        userId,
        domain,
      },
    },
    update: {
      baseUrl: safeParsed.origin,
    },
    create: {
      userId,
      domain,
      baseUrl: safeParsed.origin,
      name: domain,
    },
  });

  const audit = await prisma.audit.create({
    data: {
      userId,
      websiteId: website.id,
      targetUrl: normalizedTarget,
      maxPages: input.maxPages,
      maxDepth: input.maxDepth,
      status: 'QUEUED',
      progress: 0,
      currentStage: 'Queued for crawling',
    },
    include: {
      website: true,
    },
  });

  enqueueAuditJob(audit.id);
  return audit;
}

export async function listUserAudits(userId: string) {
  return prisma.audit.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    include: {
      website: {
        select: { domain: true, baseUrl: true },
      },
    },
  });
}

export async function getAuditDetails(userId: string, auditId: string) {
  return prisma.audit.findFirst({
    where: { id: auditId, userId },
    include: {
      website: true,
      crawledPages: {
        orderBy: [{ depth: 'asc' }, { createdAt: 'asc' }],
      },
      seoIssues: true,
      brokenLinks: true,
      performanceResults: true,
      technicalSeoResults: true,
      accessibilityIssues: true,
    },
  });
}

export async function getAuditProgress(userId: string, auditId: string) {
  return prisma.audit.findFirst({
    where: { id: auditId, userId },
    select: {
      id: true,
      status: true,
      progress: true,
      currentStage: true,
      pagesDiscovered: true,
      pagesCrawled: true,
      errorMessage: true,
      completedAt: true,
    },
  });
}

export async function deleteUserAudit(userId: string, auditId: string) {
  const existing = await prisma.audit.findFirst({
    where: { id: auditId, userId },
    select: { id: true },
  });
  if (!existing) return false;

  await prisma.audit.delete({ where: { id: auditId } });
  return true;
}