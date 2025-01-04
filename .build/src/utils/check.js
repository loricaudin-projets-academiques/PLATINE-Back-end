"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkIsPasswordValid = exports.checkIsUsernameValid = exports.checkIsEmailValid = exports.checkStringsNotEmpty = exports.checkStringNotEmpty = void 0;
const checkStringNotEmpty = (string) => {
    if (!string || string.trim().length === 0) {
        return false;
    }
    return true;
};
exports.checkStringNotEmpty = checkStringNotEmpty;
const checkStringsNotEmpty = (strings) => {
    for (const string of strings) {
        if (!string || string.trim().length === 0) {
            return false;
        }
    }
    return true;
};
exports.checkStringsNotEmpty = checkStringsNotEmpty;
const checkIsEmailValid = (string) => {
    if (!(0, exports.checkStringNotEmpty)(string)) {
        return false;
    }
    const emailRegex = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return emailRegex.test(string);
};
exports.checkIsEmailValid = checkIsEmailValid;
/*export const checkRoomTypeEnumsValid = (roomTypes: string[]): boolean => {
    if (!checkStringsNotEmpty(roomTypes)) {
        return false
    }
    for (const roomType of roomTypes) {
        if (!enumService.isValidRoomType(roomType)) {
            return false
        }
    }
    return true
}*/
const checkIsUsernameValid = (string) => {
    if (!(0, exports.checkStringNotEmpty)(string)) {
        return false;
    }
    const UsernameRegex = /^[a-zA-Z1-9]{1,}$|^[a-zA-Z1-9]{1,}[a-zA-Z1-9_\-]{0,}[a-zA-Z1-9]{1,}$/;
    return UsernameRegex.test(string);
};
exports.checkIsUsernameValid = checkIsUsernameValid;
const checkIsPasswordValid = (string) => {
    if ((0, exports.checkStringNotEmpty)(string)) {
        return false;
    }
    const PwdRegex = /^[a-zA-Z1-9@.$]{1,}$/;
    return PwdRegex.test(string);
};
exports.checkIsPasswordValid = checkIsPasswordValid;
