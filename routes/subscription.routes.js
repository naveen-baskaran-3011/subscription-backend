import { Router } from 'express';
import authorize from '../middlewares/auth.middleware.js';
import { createSubscription, getAllSubscriptions, getUserSubscriptions, getSubscription } from '../controllers/subscription.controller.js';

const subscriptionRouter = Router();

subscriptionRouter.get('/', authorize, getAllSubscriptions);

subscriptionRouter.get('/:id', authorize, getSubscription);

subscriptionRouter.post('/', authorize, createSubscription);

subscriptionRouter.put('/:id', (req, res) => {
    res.status(200).json({ message: 'Update subscription by id' + req.params.id });
});

subscriptionRouter.delete('/:id', (req, res) => {
    res.status(200).json({ message: 'Delete subscription by id' + req.params.id });
});

subscriptionRouter.get('/user/:userId', authorize, getUserSubscriptions);

subscriptionRouter.put('/:id/cancel', (req, res) => {
    res.status(200).json({ message: 'Cancel subscription by id' + req.params.id });
});

subscriptionRouter.get('/upcoming-renewals', (req, res) => {
    res.status(200).json({ message: 'GET upcoming renewals' });
});

export default subscriptionRouter;