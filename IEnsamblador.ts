import { Computadora } from './Computadora';

export interface IEnsamblador {
    instalarCPU(): void;
    instalarRAM(): void;
    instalarGPU(): void;
    getPC(): Computadora;
}
