import { Component } from '@angular/core';
import { Salutation } from './Salutation/Salutation';
import { Profil } from './profil/profil';

@Component({
  selector: 'app-root',
  imports: [Salutation,Profil],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
titre = 'Mon Appli Angular 20 !'
description = 'Crée le ' + new Date().getFullYear();
annee = 2025;
version = 'Angular v20';
prenom : string = 'Ali';
noteMax : number = 20;
estEtudiant : boolean = true;
}
