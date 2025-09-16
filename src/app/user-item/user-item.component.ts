import { Component, EventEmitter, Input, Output } from '@angular/core';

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
  styleUrl: './user-item.component.css',
})
export class UserItemComponent {
  @Input({ required: true }) id!: string;
  @Input({ required: true }) name!: string;
  @Input({ required: true }) image!: string;
  @Output() select = new EventEmitter();

  get userImage() {
    return 'assets/users/' + this.image;
  }

  onSelectUserItem() {
    this.select.emit(this.id);
  }
}
