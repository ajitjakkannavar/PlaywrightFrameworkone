const ApiClient = require('../clients/apiClient');
const Endpoints = require('../endpoints/endpoints');
const { createAuthPayload } = require('../payloads/authPayload');
const TokenManager = require('../../utils/tokenManager');

class AuthService {
    constructor(request) {
        this.apiClient = new ApiClient(request)
    }

    async createToken() {

        const payload = createAuthPayload();

        const response = await this.apiClient.post(
            Endpoints.AUTH,
            payload
        );

        const responseBody = await response.json();

        TokenManager.setToken(responseBody.token);

        return responseBody;
    }


}
module.exports = AuthService;