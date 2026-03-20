import { Router } from 'express';

const subscriptionRouter = Router();

subscriptionRouter.get('/', (req, res) => {
    res.status(200).json({ message: 'GET All subscriptions' });
});

subscriptionRouter.get('/:id', (req, res) => {
    res.status(200).json({ message: 'GET subscription by id' + req.params.id });
});

subscriptionRouter.post('/', (req, res) => {
    res.status(200).json({ message: 'Create new subscription' });
});

subscriptionRouter.put('/:id', (req, res) => {
    res.status(200).json({ message: 'Update subscription by id' + req.params.id });
});

subscriptionRouter.delete('/:id', (req, res) => {
    res.status(200).json({ message: 'Delete subscription by id' + req.params.id });
});

subscriptionRouter.get('/user/:userId', (req, res) => {
    res.status(200).json({ message: 'GET subscriptions by user id' + req.params.userId });
});

subscriptionRouter.put('/:id/cancel', (req, res) => {
    res.status(200).json({ message: 'Cancel subscription by id' + req.params.id });
});

subscriptionRouter.get('/upcoming-renewals', (req, res) => {
    res.status(200).json({ message: 'GET upcoming renewals' });
});

export default subscriptionRouter;