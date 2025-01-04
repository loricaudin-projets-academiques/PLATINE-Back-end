"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StageCOntroller = void 0;
class StageCOntroller {
    constructor(jobOfferService) {
        this.jobOfferService = jobOfferService;
    }
    async getAll(req, res) {
        res.status(200).json({ message: "Hello World !" });
    }
}
exports.StageCOntroller = StageCOntroller;
