import { Router } from "express";

const workflowRouter = Router();

workflowRouter.get("/", (req, res) => {
    console.log("Received workflow webhook:", req.body);
    res.status(200).json({ message: "Workflow webhook received" });
});

export default workflowRouter;