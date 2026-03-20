export interface TurnosProgramacionWithCupos {
    estado:         string;
    cupos:          Cupo[];
    mednam:         string;
    medcod:         string;
    sercod:         string;
    codcon:         string;
    horini:         string;
    horfin:         string;
    pronum:         number;
    promes:         string;
    profec:         string;
    turrat:         number;
    ncuposOcupados: number;
    serdes:         string;
    ncupos:         number;
}

export interface Cupo {
    fechaAndHoraCita: string;
    estaLibre:        boolean;
}
