import { IEnsamblador } from './IEnsamblador';
import { Computadora } from './Computadora';

export class ControladorEnsamblaje {
    constructor(private ensamblador: IEnsamblador) {}

    construirPC(): Computadora {
        this.ensamblador.instalarCPU();
        this.ensamblador.instalarRAM();
        this.ensamblador.instalarGPU();
        return this.ensamblador.getPC();
    }
}
