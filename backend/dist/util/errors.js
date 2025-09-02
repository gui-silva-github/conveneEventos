export class NotFoundError {
    message;
    status;
    constructor(message) {
        this.message = message;
        this.status = 404;
    }
}
