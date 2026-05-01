import { Component } from '@angular/core';
import { ChamadoService } from '../services/chamado.service';
import { Chamado } from '../models/chamado.model';
import { AlertController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page {

  chamados: Chamado[] = [];
  filtroStatus: string = 'Todos';

  constructor(
    private chamadoService: ChamadoService,
    private alertController: AlertController,
    private toastController: ToastController
  ) {}

  ionViewWillEnter() {
    this.carregarChamados();
  }

  carregarChamados() {
    this.chamados = this.chamadoService.listar();
  }

  chamadosFiltrados(): Chamado[] {
    if (this.filtroStatus === 'Todos') {
      return this.chamados;
    }
    return this.chamados.filter(c => c.status === this.filtroStatus);
  }

  chamadoSelecionado: Chamado | null = null;
  modalAtualizacaoAberto: boolean = false;
  statusEdit: string = '';
  observacaoEdit: string = '';

  async marcarEmAndamento(id: number) {
    this.chamadoService.alterarStatus(id, 'Em Andamento');
    this.carregarChamados();
    const toast = await this.toastController.create({
      message: 'Chamado em andamento!',
      duration: 1500,
      color: 'warning',
      position: 'top'
    });
    toast.present();
  }

  async finalizar(id: number) {
    this.chamadoService.alterarStatus(id, 'Finalizado');
    this.carregarChamados();
    const toast = await this.toastController.create({
      message: 'Chamado finalizado!',
      duration: 1500,
      color: 'success',
      position: 'top'
    });
    toast.present();
  }

  abrirDetalhes(chamado: Chamado) {
    this.chamadoSelecionado = chamado;
  }

  fecharDetalhes() {
    this.chamadoSelecionado = null;
  }

  abrirModalAtualizacao() {
    if (this.chamadoSelecionado) {
      this.statusEdit = this.chamadoSelecionado.status;
      this.observacaoEdit = this.chamadoSelecionado.observacao || '';
      this.modalAtualizacaoAberto = true;
    }
  }

  fecharModalAtualizacao() {
    this.modalAtualizacaoAberto = false;
  }

  async salvarAtualizacao() {
    if (this.chamadoSelecionado && this.statusEdit) {
      this.chamadoService.atualizarStatusEObservacao(
        this.chamadoSelecionado.id, 
        this.statusEdit, 
        this.observacaoEdit
      );
      
      this.chamadoSelecionado = this.chamadoService.buscarPorId(this.chamadoSelecionado.id) || null;
      this.carregarChamados();
      this.fecharModalAtualizacao();

      const toast = await this.toastController.create({
        message: 'Status e observação atualizados!',
        duration: 2000,
        color: 'success',
        position: 'top'
      });
      toast.present();
    }
  }

  async excluir(id: number) {
    const alert = await this.alertController.create({
      header: 'Confirmar exclusão',
      message: 'Deseja realmente excluir este chamado?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          handler: async () => {
            this.chamadoService.excluir(id);
            this.fecharDetalhes();
            this.carregarChamados();
            const toast = await this.toastController.create({
              message: 'Chamado excluído!',
              duration: 1500,
              color: 'danger',
              position: 'top'
            });
            toast.present();
          }
        }
      ]
    });
    await alert.present();
  }

  corPrioridade(prioridade: string): string {
    switch (prioridade) {
      case 'Alta': return 'danger';
      case 'Média': return 'warning';
      case 'Baixa': return 'success';
      default: return 'medium';
    }
  }

  corStatus(status: string): string {
    switch (status) {
      case 'Aberto': return 'primary';
      case 'Em Andamento': return 'warning';
      case 'Finalizado': return 'success';
      default: return 'medium';
    }
  }
}
