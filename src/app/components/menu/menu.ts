import { Component } from '@angular/core';
import {MatToolbar, MatToolbarRow} from '@angular/material/toolbar';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {MatMenuTrigger} from '@angular/material/menu';
import {RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  selector: 'app-menu',
  imports: [
    MatToolbar,
    MatToolbarRow,
    MatIcon,
    MatButton,
    RouterLink,
    RouterLinkActive,
  ],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {

}
