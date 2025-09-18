import { Component } from '@angular/core';
import { UserTable } from "../../elements/tables/user-table/user-table";
import { CrearUser } from "../../elements/forms/crear-user/crear-user";

@Component({
  selector: 'app-users-panel',
  imports: [UserTable, CrearUser],
  templateUrl: './users-panel.html',
  styleUrl: './users-panel.scss'
})
export class UsersPanel {

}
