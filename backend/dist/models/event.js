export default class ConveneEvent {
    id;
    title;
    image;
    date;
    time;
    description;
    location;
    constructor() {
        this.id = '';
        this.title = '';
        this.image = '';
        this.date = new Date();
        this.time = '';
        this.description = '';
        this.location = '';
    }
}
