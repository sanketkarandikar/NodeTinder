export const adminAuth = (req, res, next) => {
    const token = 123;
    if (token === 123) {
        console.log('Looks OK');
        next();
    } else res.send('Unauthorized access');
}