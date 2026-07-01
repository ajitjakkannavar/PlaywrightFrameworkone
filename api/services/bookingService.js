//import 3 files apiclient,endpoints,pauloads

const ApiClient = require('../clients/apiClient')
const Endpoints = require('../endpoints/endpoints');
const { createBookingPayload } = require('../payloads/bookingPayload')

class BookingService {
    constructor(request) {
        this.apiClient = new ApiClient(request)
    }

    async createBooking() {

        const payload = createBookingPayload()
        return await this.apiClient.post(Endpoints.BOOKING, payload)

    }
    async getBookingId(bookingid) {
        return await this.apiClient.get(`${Endpoints.BOOKING}/${bookingid}`)
    }
    async getAllBooking() {
        return await this.apiClient.get(Endpoints.BOOKING)
    }


}
module.exports = BookingService
