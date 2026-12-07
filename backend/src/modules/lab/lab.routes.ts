import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { Role } from '@prisma/client';
import { Router } from 'express';
import multer from 'multer';
import { MAX_REPORT_SIZE_BYTES, REPORT_UPLOAD_DIR } from '../../constants';
import { authenticate, authorize } from '../../middleware/auth';
import { ApiError } from '../../utils/ApiError';
import * as controller from './lab.controller';

const uploadDirectory = path.resolve(REPORT_UPLOAD_DIR);
mkdirSync(uploadDirectory, { recursive: true });

const reportUpload = multer({
  storage: multer.diskStorage({
    destination: uploadDirectory,
    filename: (req, _file, done) => done(null, `lab-${req.params.id}-${Date.now()}.pdf`),
  }),
  limits: { fileSize: MAX_REPORT_SIZE_BYTES, files: 1 },
  fileFilter: (_req, file, done) => {
    if (file.mimetype === 'application/pdf') return done(null, true);
    done(ApiError.badRequest('Only PDF reports can be uploaded', 'INVALID_FILE_TYPE'));
  },
});

const adminOnly = authorize(Role.ADMIN);
const labUsers = authorize(Role.PATIENT, Role.DOCTOR, Role.ADMIN);

export const labTestRoutes = Router();
labTestRoutes.use(authenticate);
labTestRoutes.get('/', controller.listTests);
labTestRoutes.post('/', adminOnly, controller.createTest);
labTestRoutes.patch('/:id', adminOnly, controller.updateTest);

export const labBookingRoutes = Router();
labBookingRoutes.use(authenticate);
labBookingRoutes.get('/', labUsers, controller.listBookings);
labBookingRoutes.post('/', labUsers, controller.createBooking);
labBookingRoutes.patch('/:id/status', adminOnly, reportUpload.single('report'), controller.updateBookingStatus);
labBookingRoutes.get('/:id/report', labUsers, controller.downloadReport);
