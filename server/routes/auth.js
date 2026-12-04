import express from 'express';
import { signup, signin, googleAuth } from '../controllers/auth.js';
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

const router = express.Router();


//Create a new user
router.post("/signup", signup)


//SignIn
router.post("/signin", signin)



//Google Auth
router.post("/google",googleAuth)


export default router;