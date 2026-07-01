const { test, expect } = require('../../fixtures/apiFixture');

test('Create Booking', async ({ bookingService }) => {

    const response = await bookingService.createBooking();

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    console.log(responseBody);

    expect(responseBody.bookingid).toBeTruthy();
    expect(responseBody.booking.firstname).toBe('Ajit');
});