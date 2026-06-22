export class Computadora {
    cpu: string;
    ram: string;
    gpu: string;

    constructor() {
        this.cpu = '';
        this.ram = '';
        this.gpu = '';
    }

    getDescripcion(): string {
        return `CPU: ${this.cpu}\nRAM: ${this.ram}\nGPU: ${this.gpu}`;
    }
}
