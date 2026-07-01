class ApiClient {
    constructor(request) {
        this.request = request;

    }
    async get(endpoint) {
        return await this.request.get(endpoint)
    }
    async post(endpoint, body) {
        return await this.request.post(endpoint, {
            data: body
        })
    }
    async put(endpoint, body, headers) {
        return await this.request.put(endpoint, {
            headers,
            data: body

        })
    }
    async patch(endpoint, body, headers) {
        return await this.request.patch(endpoint, {
            headers,
            data: body
        })
    }
    async delete(endpoint, headers) {
        return await this.request.delete(endpoint, {
            headers
        })

    }
}
module.exports = ApiClient;