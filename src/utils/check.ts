import enumService from "@/api/services/enum.service";


export const checkStringNotEmpty = (string: string): boolean => {
    if (!string || string.trim().length === 0) {
        return false;
    }
    return true;
}

export const checkStringsNotEmpty = (strings: string[]): boolean => {
    for (const string of strings) {
        if (!string || string.trim().length === 0) {
            return false;
        }
    }
    return true;
}

export const checkIsEmailValid = (string: string): boolean => {
    if (!checkStringNotEmpty(string)) {
        return false;
    }
    const emailRegex = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return emailRegex.test(string);
}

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

export const checkIsUsernameValid = (string: string): boolean => {
    if (!checkStringNotEmpty(string)) {
        return false;
    }
    const UsernameRegex = /^[a-zA-Z1-9]{1,}$|^[a-zA-Z1-9]{1,}[a-zA-Z1-9_\-]{0,}[a-zA-Z1-9]{1,}$/;
    return UsernameRegex.test(string)
}

export const checkIsPasswordValid = (string: string): boolean => {
    if(checkStringNotEmpty(string)){
        return false;
    }
    const PwdRegex = /^[a-zA-Z1-9@.$]{1,}$/;
    return PwdRegex.test(string)
}