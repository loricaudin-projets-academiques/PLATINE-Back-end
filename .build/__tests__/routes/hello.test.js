"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../../src/app"));
afterAll(() => {
    console.info("All the test has been executed ! \n The server is closing...");
    app_1.default.close();
    console.info("Server closed !");
});
describe("Test the hello path", () => {
    test("It should response the GET method", (done) => {
        (0, supertest_1.default)(app_1.default)
            .get("/V1/hello")
            .then((response) => {
            expect(response.statusCode).toBe(400);
            done();
        });
    });
});
