export default class ConveneError{
    code: number
    info: Object

    constructor(){
        this.code = 0
        this.info = {
            message: ''
        }
    }
}