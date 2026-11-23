// responsible for requests
export default class Requester {
    authorization = "";
    webNextAuthToken = "";
    isWebNextAuthTokenSet = false;
    updateToken(token) {
        this.authorization = `Token ${token}`;
    }
    updateWebNextAuthToken(token) {
        const clean = token
            ?.trim()
            .replace(/^web-next-auth=/, "")
            .replace(/;$/, "");
        if (clean) {
            this.webNextAuthToken = `web-next-auth=${clean}`;
            this.isWebNextAuthTokenSet = true;
        }
        else {
            this.webNextAuthToken = "";
            this.isWebNextAuthTokenSet = false;
        }
    }
    async request(url, options) {
        let headers = {
            "User-Agent": "Character.AI",
            DNT: "1",
            "Sec-GPC": "1",
            Connection: "close",
            "Upgrade-Insecure-Requests": "1",
            "Sec-Fetch-Dest": "document",
            "Sec-Fetch-Mode": "navigate",
            "Sec-Fetch-Site": "none",
            "Sec-Fetch-User": "?1",
            TE: "trailers",
        };
        let body = options.body;
        if (options.includeAuthorization)
            headers["Authorization"] = this.authorization;
        if (options.includeCookies) {
            if (!this.webNextAuthToken)
                throw Error("WebNextAuthToken is not set.");
            headers["Cookie"] = this.webNextAuthToken;
        }
        if (options.contentType)
            headers["Content-Type"] = options.contentType;
        if (options.formData) {
            const formData = options.contentType == "application/x-www-form-urlencoded"
                ? new URLSearchParams()
                : new FormData();
            Object.entries(options.formData).forEach((entry) => formData.append(entry[0], entry[1]));
            body = formData;
        }
        if (typeof body === "string")
            headers["Content-Length"] = body.length;
        return await fetch(url, { headers, method: options.method, body });
    }
}
//# sourceMappingURL=requester.js.map