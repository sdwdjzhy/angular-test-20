import { Component } from '@angular/core';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { FormsModule } from '@angular/forms';
import { IrOptionComponent } from '../../components/ir-option/ir-option';

@Component({
    selector: 'app-test',
    imports: [NzSelectModule, FormsModule, IrOptionComponent],
    templateUrl: './test.html',
    styleUrl: './test.scss',
})
export class Test {
    value: string = 'A';

    list = [
        {
            id: 'A',
            text: '111',
        },
        {
            id: 'B',
            text: '2222',
        },
        {
            id: 'C',
            text: '33333',
        },
    ];
}
