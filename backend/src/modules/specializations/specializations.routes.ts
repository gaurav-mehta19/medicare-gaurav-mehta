import { Router } from 'express';
import { prisma } from '../../config/prisma';
import { handle } from '../../http/handle';
import { authenticate } from '../../middleware/auth';

export const specializationRoutes = Router();

specializationRoutes.get(
  '/',
  authenticate,
  handle({}, async () => {
    const specializations = await prisma.specialization.findMany({
      orderBy: { name: 'asc' },
      include: { _count: { select: { doctors: { where: { isAvailable: true, user: { isActive: true } } } } } },
    });
    return {
      data: specializations.map((specialization) => ({
        id: specialization.id,
        name: specialization.name,
        department: specialization.department,
        symptoms: specialization.symptoms.split(',').map((symptom) => symptom.trim()).filter(Boolean),
        doctorCount: specialization._count.doctors,
      })),
    };
  }),
);
