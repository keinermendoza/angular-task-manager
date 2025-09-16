import { Component, signal, computed } from '@angular/core';
import { DUMMY_USERS } from '../dummy-users';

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

  private getRandomUser(): UserItem  {
  const getRandomIndex = () => {
    return Math.floor(Math.random() * DUMMY_USERS.length); 
  }
  return DUMMY_USERS[getRandomIndex()];
}

  currentUser = signal(this.getRandomUser());
  userImage = computed(() => "assets/users/" + this.currentUser().avatar)  

  onChangeCurrentUser() {
    this.currentUser.set(this.getRandomUser());
  }

}
