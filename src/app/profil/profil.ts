import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-profil',
  templateUrl: './profil.html',
  styleUrl: './profil.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Profil {
  nom : string = 'Zouhdi';
  prenom : string = 'Ali';
  email : string = "ali@gmail.com";
}
