import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {
  email = '';
  password = '';

  constructor(private router: Router, private toastController: ToastController) {}

  ngOnInit() {}

  async entrar() {
    if (!this.email || !this.password) {
      const toast = await this.toastController.create({
        message: 'Preencha todos os campos para entrar!',
        duration: 2000,
        color: 'danger',
        position: 'top',
        icon: 'warning-outline'
      });
      await toast.present();
      return;
    }

    // Se passou na validação, limpa e navega
    this.email = '';
    this.password = '';
    this.router.navigate(['/menu']);
  }
}
