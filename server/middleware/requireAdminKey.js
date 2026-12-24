export default function requireAdminKey(req, res, next) {
  if (!process.env.ADMIN_KEY || req.get('x-admin-key') !== process.env.ADMIN_KEY) {
    res.sendStatus(401);
    return;
  }
  next();
}
