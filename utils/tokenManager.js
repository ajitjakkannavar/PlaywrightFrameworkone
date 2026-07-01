let token = null;

class TokenManager {

    static setToken(newToken) {
        token = newToken;
    }

    static getToken() {
        return token;
    }

    static clearToken() {
        token = null;
    }

}

module.exports = TokenManager;