import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
    // console.log(req.headers)
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        console.error("Authorization header missing");
        return res.status(401).json({ message: "Unauthorized: No Authorization header" });
    }

    if (!authHeader.startsWith("Bearer ")) {
        console.error("Authorization header does not start with Bearer");
        return res.status(401).json({ message: "Unauthorized: Invalid Authorization format" });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
        console.error("Token missing after Bearer");
        return res.status(401).json({ message: "Unauthorized: Token missing" });
    }

    try {
        // console.log(token)
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        console.error("Token verification failed:", error.message);
        res.status(401).json({ message: "Unauthorized: Invalid token", error: error.message });
    }
};
