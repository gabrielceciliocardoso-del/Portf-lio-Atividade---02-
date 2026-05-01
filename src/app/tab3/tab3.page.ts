import { Component } from '@angular/core';
import { ChamadoService } from '../services/chamado.service';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false,
})
export class Tab3Page {

  constructor(private chamadoService: ChamadoService) {}

  get totalChamados(): number {
    return this.chamadoService.totalChamados();
  }

  get abertos(): number {
    return this.chamadoService.contarPorStatus('Aberto');
  }

  get emAndamento(): number {
    return this.chamadoService.contarPorStatus('Em Andamento');
  }

  get finalizados(): number {
    return this.chamadoService.contarPorStatus('Finalizado');
  }

  get prioridadeBaixa(): number {
    return this.chamadoService.contarPorPrioridade('Baixa');
  }

  get prioridadeMedia(): number {
    return this.chamadoService.contarPorPrioridade('Média');
  }

  get prioridadeAlta(): number {
    return this.chamadoService.contarPorPrioridade('Alta');
  }
}
