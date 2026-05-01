import { Component, OnInit } from '@angular/core';
import { ToastController, AlertController } from '@ionic/angular';
import { TecnicoService } from '../services/tecnico.service';
import { Tecnico } from '../models/tecnico.model';

@Component({
  selector: 'app-tecnico',
  templateUrl: './tecnico.page.html',
  styleUrls: ['./tecnico.page.scss'],
  standalone: false
})
export class TecnicoPage implements OnInit {

  nome: string = '';
  especialidade: string = '';
  telefone: string = '';
  situacao: string = 'Ativo';

  tecnicosCadastrados: Tecnico[] = [];
  modalListagemAberto: boolean = false;

  constructor(
    private tecnicoService: TecnicoService,
    private toastController: ToastController,
    private alertController: AlertController
  ) { }

  ngOnInit() {
  }

  abrirModalListagem() {
    this.tecnicosCadastrados = this.tecnicoService.listar();
    this.modalListagemAberto = true;
  }

  fecharModalListagem() {
    this.modalListagemAberto = false;
  }

  async salvar() {
    if (!this.nome || !this.especialidade || !this.telefone || !this.situacao) {
      const toast = await this.toastController.create({
        message: 'Preencha todos os campos obrigatórios!',
        duration: 2000,
        color: 'danger',
        position: 'top'
      });
      toast.present();
      return;
    }

    const novoTecnico: Tecnico = {
      id: 0,
      nome: this.nome,
      especialidade: this.especialidade,
      telefone: this.telefone,
      situacao: this.situacao
    };

    this.tecnicoService.adicionar(novoTecnico);
    
    this.nome = '';
    this.especialidade = '';
    this.telefone = '';
    this.situacao = 'Ativo';

    const toast = await this.toastController.create({
      message: 'Técnico salvo com sucesso!',
      duration: 2000,
      color: 'success',
      position: 'top'
    });
    toast.present();
  }

  async excluirTecnico(id: number) {
    const alert = await this.alertController.create({
      header: 'Confirmar exclusão',
      message: 'Deseja realmente excluir este técnico?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          handler: async () => {
            this.tecnicoService.excluir(id);
            this.tecnicosCadastrados = this.tecnicoService.listar();
            const toast = await this.toastController.create({
              message: 'Técnico excluído!',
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

}
