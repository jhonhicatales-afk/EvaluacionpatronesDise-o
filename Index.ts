import { ControladorEnsamblaje } from './ControladorEnsamblaje';
import { EnsambladorGaming } from './EnsambladorGaming';
import { EnsambladorOficina } from './EnsambladorOficina';
import { Computadora } from './Computadora';

function mostrarResultado(titulo: string, pc: Computadora): void {
    console.log('-------------------------------');
    console.log(titulo);
    console.log(pc.getDescripcion());
}

const controladorGaming = new ControladorEnsamblaje(new EnsambladorGaming());
const pcGaming = controladorGaming.construirPC();
mostrarResultado('PC Gaming ensamblada', pcGaming);

const controladorOficina = new ControladorEnsamblaje(new EnsambladorOficina());
const pcOficina = controladorOficina.construirPC();
mostrarResultado('PC de Oficina ensamblada', pcOficina);
