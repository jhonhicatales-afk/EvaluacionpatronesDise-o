import { IEnsamblador } from './IEnsamblador';
import { Computadora } from './Computadora';

export class EnsambladorOficina implements IEnsamblador {
    private computadora: Computadora;

    constructor() {
        this.computadora = new Computadora();
    }

    instalarCPU(): void {
        this.computadora.cpu = 'Intel Core i5-13400';
    }

    instalarRAM(): void {
        this.computadora.ram = '16GB DDR4';
    }

    instalarGPU(): void {
        this.computadora.gpu = 'Intel UHD Graphics 770';
    }

    getPC(): Computadora {
        return this.computadora;
    }
}
