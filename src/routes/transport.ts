import { Router } from 'express';
import TransportController from '../controllers/transportController';

const router = Router();
const transportController = new TransportController();

export function setTransportRoutes(app: Router) {
    app.post('/transport/request', transportController.requestTransport.bind(transportController));
    app.post('/transport/confirm', transportController.confirmTransport.bind(transportController));
}