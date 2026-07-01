function createBookingPayload(overrides={}) {

    return {

        firstname: "Ajit",

        lastname: "Jakkannavar",

        totalprice: 5000,

        depositpaid: true,

        bookingdates: {

            checkin: "2026-07-01",

            checkout: "2026-07-10"

        },

        additionalneeds: "Breakfast",
        ...overrides


    };

}

module.exports = {createBookingPayload};