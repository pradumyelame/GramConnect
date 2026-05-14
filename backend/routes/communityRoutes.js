import express from 'express';
import {
  addMeetingMinutes,
  getMeetingMinutes,
  addProjectUpdate,
  getProjectUpdates,
  registerForEvent,
  getEventRegistrations,
  addVolunteerProgram,
  getVolunteerPrograms,
  addAnnouncement,
  getAnnouncements
} from '../controllers/communityController.js';
import { authMiddleware, isAdmin } from '../middlewares/auth.js';

const router = express.Router();

// Meeting Minutes
router.post('/meeting-minutes', authMiddleware, isAdmin, addMeetingMinutes);
router.get('/meeting-minutes', getMeetingMinutes);

// Project Updates
router.post('/project-updates', authMiddleware, isAdmin, addProjectUpdate);
router.get('/project-updates', getProjectUpdates);

// Event Registrations
router.post('/event-registrations', authMiddleware, registerForEvent);
router.get('/event-registrations/:eventId', authMiddleware, isAdmin, getEventRegistrations);

// Volunteer Programs
router.post('/volunteer-programs', authMiddleware, isAdmin, addVolunteerProgram);
router.get('/volunteer-programs', getVolunteerPrograms);

// Announcements
router.post('/announcements', authMiddleware, isAdmin, addAnnouncement);
router.get('/announcements', getAnnouncements);

export default router;
