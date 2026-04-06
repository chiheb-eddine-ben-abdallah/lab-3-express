import http from "http";

function makeRequest(method, path, data = null) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: "localhost",
            port: 3000,
            path: path,
            method: method,
            headers: {
                "Content-Type": "application/json"
            }
        };

        const req = http.request(options, (res) => {
            let body = "";

            res.on("data", (chunk) => body += chunk);

            res.on("end", () => {
                resolve({
                    status: res.statusCode,
                    body: JSON.parse(body)
                });
            });
        });

        req.on("error", reject);

        if (data) {
            req.write(JSON.stringify(data));
        }

        req.end();
    });
}

async function testAPI() {
    console.log("TESTING EVENT MANAGER API\n");

    try {
        let result;

        result = await makeRequest("GET", "/api/events");
        console.log("GET /api/events ->", result.status);

        result = await makeRequest("POST", "/api/events", {
            title: "Docker Masterclass",
            date: "2026-06-01",
            location: "Sfax",
            capacity: 35
        });
        console.log("POST /api/events ->", result.status);

        result = await makeRequest("GET", "/api/events/1");
        console.log("GET /api/events/1 ->", result.status);

        result = await makeRequest("PUT", "/api/events/1", {
            title: "Advanced JavaScript Workshop",
            date: "2026-02-15",
            location: "Sfax",
            capacity: 30
        });
        console.log("PUT /api/events/1 ->", result.status);

        result = await makeRequest("DELETE", "/api/events/2");
        console.log("DELETE /api/events/2 ->", result.status);

        result = await makeRequest("POST", "/api/events", {
            title: "Incomplete Event"
        });
        console.log("POST invalid /api/events ->", result.status);

        result = await makeRequest("GET", "/api/events/999");
        console.log("GET /api/events/999 ->", result.status);

        console.log("\nAll tests complete.");
    } catch (error) {
        console.error("Test failed:", error.message);
    }
}

setTimeout(testAPI, 1000);