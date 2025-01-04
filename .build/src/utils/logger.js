"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoggerService = exports.LogLevel = void 0;
var LogLevel;
(function (LogLevel) {
    LogLevel["ERROR"] = "\u274C";
    LogLevel["WARN"] = "\u26A0\uFE0F";
    LogLevel["INFO"] = "\u2139\uFE0F";
    LogLevel["DEBUG"] = "\uD83E\uDD16";
    LogLevel["SUCCESS"] = "\u2705";
})(LogLevel || (exports.LogLevel = LogLevel = {}));
class LoggerService {
    constructor() {
        this.logLevel = process.env.LOG_LEVEL || LogLevel.INFO;
    }
    static getInstance() {
        if (!LoggerService.instance) {
            LoggerService.instance = new LoggerService();
        }
        return LoggerService.instance;
    }
    formatMessage(level, message, metadata) {
        const timestamp = new Date().toISOString();
        const metadataString = metadata ? ` ${JSON.stringify(metadata)}` : '';
        return `${timestamp} [${level}]: ${message}${metadataString}`;
    }
    shouldLog(level) {
        const levels = Object.values(LogLevel);
        return levels.indexOf(level) <= levels.indexOf(this.logLevel);
    }
    error(message, metadata) {
        if (this.shouldLog(LogLevel.ERROR)) {
            console.error(this.formatMessage(LogLevel.ERROR, message, metadata));
        }
    }
    warn(message, metadata) {
        if (this.shouldLog(LogLevel.WARN)) {
            console.warn(this.formatMessage(LogLevel.WARN, message, metadata));
        }
    }
    info(message, metadata) {
        if (this.shouldLog(LogLevel.INFO)) {
            console.info(this.formatMessage(LogLevel.INFO, message, metadata));
        }
    }
    debug(message, metadata) {
        if (this.shouldLog(LogLevel.DEBUG)) {
            console.debug(this.formatMessage(LogLevel.DEBUG, message, metadata));
        }
    }
    success(message, metadata) {
        if (this.shouldLog(LogLevel.SUCCESS)) {
            console.log(this.formatMessage(LogLevel.SUCCESS, message, metadata));
        }
    }
    setLogLevel(level) {
        this.logLevel = level;
    }
}
exports.LoggerService = LoggerService;
exports.default = LoggerService.getInstance();
