const base = require('@playwright/test');
const BookingService = require('../api/services/bookingService');
const AuthService = require('../api/services/authService');

exports.test = base.test.extend({

    bookingService: async ({ request }, use) => {

        const bookingService = new BookingService(request);

        await use(bookingService);

    },

    authService: async ({ request }, use) => {

        const authService = new AuthService(request);

        await use(authService);

    }

});

exports.expect = base.expect;