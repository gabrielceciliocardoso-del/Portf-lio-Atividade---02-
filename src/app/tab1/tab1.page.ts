import { Component } from '@angular/core';
import { ChamadoService } from '../services/chamado.service';
import { Chamado } from '../models/chamado.model';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {

  solicitante: string = '';
  titulo: string = '';
  descricao: string = '';
  setor: string = '';
  prioridade: string = '';
  tecnicoResponsavel: string = '';
  dataAbertura: string = '';

  constructor(
    private chamadoService: ChamadoService,
    private toastController: ToastController
  ) {}

  async salvar() {
    if (!this.solicitante || !this.titulo || !this.setor || !this.prioridade || !this.tecnicoResponsavel || !this.dataAbertura) {
      const toast = await this.toastController.create({
        message: 'Preencha todos os campos obrigatórios!',
        duration: 2000,
        color: 'danger',
        position: 'top'
      });
      toast.present();
      return;
    }

    const novoChamado: Chamado = {
      id: 0,
      solicitante: this.solicitante,
      titulo: this.titulo,
      descricao: this.descricao,
      setor: this.setor,
      prioridade: this.prioridade,
      tecnicoResponsavel: this.tecnicoResponsavel,
      status: 'Aberto',
      dataAbertura: this.dataAbertura
    };

    this.chamadoService.adicionar(novoChamado);
    this.limparFormulario();

    const toast = await this.toastController.create({
      message: 'Chamado aberto com sucesso!',
      duration: 2000,
      color: 'success',
      position: 'top'
    });
    toast.present();
  }

  limparFormulario() {
    this.solicitante = '';
    this.titulo = '';
    this.descricao = '';
    this.setor = '';
    this.prioridade = '';
    this.tecnicoResponsavel = '';
    this.dataAbertura = '';
  }
}
