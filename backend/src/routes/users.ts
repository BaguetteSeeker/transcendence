import { Router } from 'express';
import { asyncHandler } from '../http';
import { publicProfile } from '../users/users.service';

export const usersRouter = Router();

/** GET /api/users/:username - public profile */
usersRouter.get(
  '/:username',
  asyncHandler(async (req, res) => {
    res.json(await publicProfile(req.params.username!));
  }),
);
