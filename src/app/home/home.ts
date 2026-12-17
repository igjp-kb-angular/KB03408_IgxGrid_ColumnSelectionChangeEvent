import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';
import { DATA } from './customers';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxGridComponent],
})
export class Home {
  protected readonly data = DATA;

  protected onColumnSelectionChanging() {
    console.log('columnSelectionChanging!');
  }
}
