import { Router } from 'express';

const userRouter = Router();

userRouter.get('/', (req, res) => {
    res.status(200).json({ message: 'GET All users' });
});

userRouter.get('/:id', (req, res) => {
    res.status(200).json({ message: 'GET user by id' + req.params.id });
});

userRouter.post('/', (req, res) => {
    res.status(200).json({ message: 'Create new user' });
});

userRouter.put('/:id', (req, res) => {
    res.status(200).json({ message: 'Update user by id' + req.params.id });
});

userRouter.delete('/:id', (req, res) => {
    res.status(200).json({ message: 'Delete user by id' + req.params.id });
});

export default userRouter;