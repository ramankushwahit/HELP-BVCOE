import express from 'express'
import isAuthenticated from '../middleware/isAuthenticated.js';
import { allReports , report , ReportById } from '../Controller/LostFound.js';


const router  = express.Router();

router.post("/report-item" , isAuthenticated , report)
router.get("/" , allReports);
router.get("/:id" , ReportById);

export default router;
