import { Router } from 'express';
import ItemsController from '../controllers/itemsController';

const router = Router();
const itemsController = new ItemsController();

export function setItemRoutes(app) {
    app.use('/items', router);
    router.get('/', itemsController.getItems.bind(itemsController));
    router.post('/', itemsController.addItem.bind(itemsController));
    router.delete('/:id', itemsController.deleteItem.bind(itemsController));
}