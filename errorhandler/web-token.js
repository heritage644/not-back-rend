const jwt = require("jsonwebtoken");

const validateToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Token is missing" });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // depending on how you signed token:
        req.user = decoded;

        next();
    } catch (err) {
        return res.status(401).json({ message: "User is not authorized" });
    }
};

module.exports = {validateToken};