const errorMiddleware = (err, req, res, next) => {
    //console.error('errstack>>>'+err.stack);
    return res.status(err.status || 500).json({ message: err.message, error:  err.details});
}

module.exports = errorMiddleware;