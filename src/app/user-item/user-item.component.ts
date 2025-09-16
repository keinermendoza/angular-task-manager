import { Component,Input } from '@angular/core';

export interface UserItem {
  id: string;
  name: string;
  avatar: string;
}


@Component({
  selector: 'app-user-item',
  standalone: true,
  imports: [],
  templateUrl: './user-item.component.html',
  styleUrl: './user-item.component.css'
})
export class UserItemComponent {
  @Input({required: true}) name!: string;
  @Input({required: true}) image!: string;

  get userImage() {
    return "assets/users/" + this.image;
  }
}
