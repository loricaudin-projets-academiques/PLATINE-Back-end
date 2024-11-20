import express from 'express';
import { getEdt } from '../../Controller/Edt/edtController';

const router = express.Router();

router.get("/test",getEdt)

export default router;
