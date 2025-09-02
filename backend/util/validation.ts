export function isValidText(value: string, minLength = 1){
    return value && value.trim().length >= minLength
}

export function isValidDate(value: Date){
    const date: Date = new Date(value);
    return value && date.toString() !== 'Invalid Date';
}