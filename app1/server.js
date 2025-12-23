import Koa from 'koa';
import Router from '@koa/router';
import homeController from './controllers/homeController.js';
const app = new Koa();


const router = new Router();
router.get('/', homeController.index);
router.get('/about', homeController.about);
app.use(router.routes());
app.use(router.allowedMethods());
app.listen(3000, () => console.log('Server running on http://localhost:3000'));