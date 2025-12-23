export const index = async ctx => {
  ctx.body = 'Welcome to Home Page';
};

export const about = async ctx => {
  ctx.body = 'This is About Page';
};

export default { index, about };