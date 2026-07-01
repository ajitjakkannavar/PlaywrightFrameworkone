const { test, expect } = require('../../fixtures/apiFixture');
const TokenManager = require('../../utils/tokenManager');


test('Generate Authentication Token', async ({ authService }) => {

    const responseBody = await authService.createToken();

    console.log(responseBody);

    expect(responseBody.token).toBeTruthy();

    console.log("Stored Token:", TokenManager.getToken());

});