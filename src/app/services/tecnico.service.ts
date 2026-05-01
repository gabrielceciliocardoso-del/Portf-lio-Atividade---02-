import { Injectable } from '@angular/core';
import { Tecnico } from '../models/tecnico.model';

/**
 * TecnicoService
 * Serviço para gerenciar o cadastro de técnicos na memória.
 * - Utiliza array para armazenamento.
 * - Compartilha o estado dos técnicos com a tela de cadastro e futuras listagens.
 */
@Injectable({
  providedIn: 'root'
})
export class TecnicoService {

  // Armazenamento em array conforme requisito
  private tecnicos: Tecnico[] = [
    { id: 1, nome: 'João Carlos', especialidade: 'Redes', telefone: '(11) 98888-7777', situacao: 'Ativo' },
    { id: 2, nome: 'Ana Souza', especialidade: 'Hardware', telefone: '(11) 97777-6666', situacao: 'Ativo' },
    { id: 3, nome: 'Marcos Silva', especialidade: 'Software', telefone: '(11) 96666-5555', situacao: 'Férias' }
  ];

  constructor() { }

  listar(): Tecnico[] {
    return this.tecnicos;
  }

  adicionar(tecnico: Tecnico): void {
    tecnico.id = Date.now();
    this.tecnicos.push(tecnico);
  }

  excluir(id: number): void {
    this.tecnicos = this.tecnicos.filter(t => t.id !== id);
  }
}
