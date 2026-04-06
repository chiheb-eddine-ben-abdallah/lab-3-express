export const logger = (req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`\n[${timestamp}] ${req.method} ${req.path}`);
    console.log(`Body: ${JSON.stringify(req.body)}`);
    next();
};

export const validateEventInput = (req, res, next) => {
    const { title, date, location, capacity } = req.body;

    if (!title || !date || !location || !capacity) {
        return res.status(400).json({
            success: false,
            message: "Missing required fields",
            required: ["title", "date", "location", "capacity"]
        });
    }

    if (typeof title !== "string") {
        return res.status(400).json({
            success: false,
            message: "Title must be a string"
        });
    }

    if (typeof capacity !== "number" || capacity < 1) {
        return res.status(400).json({
            success: false,
            message: "Capacity must be a number >= 1"
        });
    }

    next();
};

export const measureTime = (req, res, next) => {
    const start = Date.now();

    const originalJson = res.json;
    res.json = function (data) {
        const elapsed = Date.now() - start;
        console.log(`Response time: ${elapsed}ms`);
        return originalJson.call(this, data);
    };

    next();
};

export const errorHandler = (err, req, res, next) => {
    console.error("ERROR:", err.message);

    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
};