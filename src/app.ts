import express from 'express';
import { setItemRoutes } from './routes/items';
import { setTransportRoutes } from './routes/transport';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

setItemRoutes(app);
setTransportRoutes(app);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});