import { Cupo, TurnosProgramacionWithCupos } from "./TurnosProgramacion";

export class TurnosProgramacionesClass{
    private estado?: string;
    private cupos?: Cupo[];
    private mednam?: string;
    private medcod?: string;
    private sercod?: string;
    private codcon?: string;
    private horini?: string;
    private horfin?: string;
    private pronum?: number;
    private promes?: string;
    private profec?: string;
    private turrat?: number;
    private ncuposOcupados?:number;
    private serdes?: string;
    private ncupos?: number;

    private paginaActual!:number;

    constructor (turnosProgramacion:TurnosProgramacionWithCupos){
        this.estado = turnosProgramacion.estado;
        this.cupos = turnosProgramacion.cupos;
        this.mednam = turnosProgramacion.mednam;
        this.medcod = turnosProgramacion.medcod;
        this.sercod = turnosProgramacion.sercod;
        this.codcon = turnosProgramacion.codcon;
        this.horini = turnosProgramacion.horini;
        this.horfin = turnosProgramacion.horfin;
        this.pronum = turnosProgramacion.pronum;
        this.promes = turnosProgramacion.promes;
        this.profec = turnosProgramacion.profec;
        this.turrat = turnosProgramacion.turrat;
        this.ncuposOcupados = turnosProgramacion.ncuposOcupados;
        this.serdes = turnosProgramacion.serdes;
        this.ncupos = turnosProgramacion.ncupos;

        this.paginaActual = 1;
    }

    getEstado(){
        return this.estado;
    }
    getCupos(){
        return this.cupos;
    }
    getMednam(){
        return this.mednam;
    }
    getMedcod(){
        return this.medcod;
    }
    getSercod(){
        return this.sercod;
    }
    getCodcon(){
        return this.codcon;
    }
    getHorini(){
        return this.horini;
    }
    getHorfin(){
        return this.horfin;
    }
    getPronum(){
        return this.pronum;
    }
    getPromes(){
        return this.promes;
    }
    getProfec(){
        return this.profec;
    }
    getTurrat(){
        return this.turrat;
    }
    getNcuposOcupados(){
        return this.ncuposOcupados;
    }
    getSerdes(){
        return this.serdes;
    }
    getNcupos(){
        return this.ncupos;
    }
    getPaginaActual(){
        return this.paginaActual;
    }
    getTotalPaginasCuposDisponibles(cuposPorPagina:number){
        return Math.ceil(this.getSoloCuposLibres().length / cuposPorPagina);
    }
    setPaginaActual(paginaActual:number){
        this.paginaActual = paginaActual;
    }

    getSoloCuposLibres():Cupo[]{
        const cuposDisponibles:Cupo[]=[];
        this.cupos!.forEach(res => {
            if(res.estaLibre){
                cuposDisponibles.push(res);
            }
        })
        return cuposDisponibles;
    }
}