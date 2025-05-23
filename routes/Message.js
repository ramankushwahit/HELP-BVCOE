import express from "express";
import { sendMessage , getMessage , sendMessageToChatForum , getChatForumMessages } from "../Controller/Message.js";
import isAuthenticated from "../middleware/isAuthenticated.js";

const router = express.Router();

router.route("/send/:id").post(isAuthenticated , sendMessage);
router.post("/openforum/send/:id" , isAuthenticated , sendMessageToChatForum);
router.get("/openform" , getChatForumMessages)
router.route("/:id").get(isAuthenticated , getMessage);

export default router;

