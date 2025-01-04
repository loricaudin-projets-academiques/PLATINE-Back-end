"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlternanceController = void 0;
class AlternanceController {
    constructor(jobOfferService) {
        this.jobOfferService = jobOfferService;
    }
    async getAll(req, res) {
        res.status(200).json({ message: "Hello World !" });
    }
}
exports.AlternanceController = AlternanceController;
