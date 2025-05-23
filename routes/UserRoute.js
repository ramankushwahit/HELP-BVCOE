import express from "express"

import {register , login , logout , getOthersUsers , userInfo} from "../Controller/user.js";

import isAuthenticated from '../middleWare/isAuthenticated.js';

const router = express.Router();

router.post("/register" , register);
router.post("/login" , login);
router.get("/verify" , logout);
router.get("/user-id" , userInfo);
router.route("/").get(isAuthenticated, getOthersUsers);


export default router;
