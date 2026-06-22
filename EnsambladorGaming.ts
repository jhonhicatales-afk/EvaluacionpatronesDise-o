import { IEnsamblador } from './IEnsamblador';
import { Computadora } from './Computadora';

export class EnsambladorGaming implements IEnsamblador {
    private computadora: Computadora;

    constructor() {
        this.computadora = new Computadora();
    }

    instalarCPU(): void {
        this.computadora.cpu = 'Intel Core i9-14900K';
    }

    instalarRAM(): void {
        this.computadora.ram = '32GB DDR5';
    }

    instalarGPU(): void {
        this.computadora.gpu = 'NVIDIA GeForce RTX 4090';
    }

    getPC(): Computadora {
        return this.computadora;
    }
}
