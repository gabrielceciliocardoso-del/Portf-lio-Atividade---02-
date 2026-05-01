import { Injectable } from '@angular/core';
import { Chamado } from '../models/chamado.model';

/**
 * ChamadoService
 * Serviço responsável por gerenciar os dados dos chamados no aplicativo.
 * Atendendo aos requisitos do projeto:
 * - Não utiliza banco de dados.
 * - Armazena os dados em um array (memória volátil).
 * - Compartilha os dados entre as diferentes páginas do app.
 */
@Injectable({
  providedIn: 'root'
})
export class ChamadoService {

  // Array que atua como banco de dados temporário
  private chamados: Chamado[] = [
    {
      id: 1,
      solicitante: 'Maria Silva',
      titulo: 'Computador não liga',
      descricao: 'Computador da recepção não está ligando desde ontem.',
      setor: 'TI',
      prioridade: 'Alta',
      tecnicoResponsavel: 'João Carlos',
      status: 'Aberto',
      dataAbertura: '2026-04-28'
    },
    {
      id: 2,
      solicitante: 'Carlos Eduardo',
      titulo: 'Troca de toner',
      descricao: 'Impressora do 2º andar precisa de troca de toner.',
      setor: 'Operações',
      prioridade: 'Baixa',
      tecnicoResponsavel: 'Ana Souza',
      status: 'Em Andamento',
      dataAbertura: '2026-04-25'
    },
    {
      id: 3,
      solicitante: 'Fernanda Lima',
      titulo: 'Instalação de software',
      descricao: 'Instalar pacote Office no notebook novo do RH.',
      setor: 'RH',
      prioridade: 'Média',
      tecnicoResponsavel: 'João Carlos',
      status: 'Finalizado',
      dataAbertura: '2026-04-20',
      dataFinalizacao: '2026-04-22'
    }
  ];

  constructor() {}

  listar(): Chamado[] {
    return this.chamados;
  }

  buscarPorId(id: number): Chamado | undefined {
    return this.chamados.find(c => c.id === id);
  }

  adicionar(chamado: Chamado): void {
    chamado.id = Date.now();
    chamado.status = 'Aberto';
    if (!chamado.dataAbertura) {
      chamado.dataAbertura = new Date().toISOString().split('T')[0];
    }
    this.chamados.push(chamado);
  }

  atualizar(chamado: Chamado): void {
    const index = this.chamados.findIndex(c => c.id === chamado.id);
    if (index !== -1) {
      this.chamados[index] = chamado;
    }
  }

  excluir(id: number): void {
    this.chamados = this.chamados.filter(c => c.id !== id);
  }

  alterarStatus(id: number, novoStatus: string): void {
    const chamado = this.buscarPorId(id);
    if (chamado) {
      chamado.status = novoStatus;
      if (novoStatus === 'Finalizado' && !chamado.dataFinalizacao) {
        chamado.dataFinalizacao = new Date().toISOString().split('T')[0];
      }
    }
  }

  atualizarStatusEObservacao(id: number, novoStatus: string, observacao: string): void {
    const chamado = this.buscarPorId(id);
    if (chamado) {
      chamado.status = novoStatus;
      chamado.observacao = observacao;
      if (novoStatus === 'Finalizado' && !chamado.dataFinalizacao) {
        chamado.dataFinalizacao = new Date().toISOString().split('T')[0];
      }
    }
  }

  contarPorStatus(status: string): number {
    return this.chamados.filter(c => c.status === status).length;
  }

  contarPorPrioridade(prioridade: string): number {
    return this.chamados.filter(c => c.prioridade === prioridade).length;
  }

  totalChamados(): number {
    return this.chamados.length;
  }
}
