import { Component, Input, ViewEncapsulation } from '@angular/core';
import { NzOptionComponent, NzSelectModule } from 'ng-zorro-antd/select';
@Component({
    selector: 'ir-option',
    imports: [NzSelectModule, NzOptionComponent],
    standalone: true,
    template: `
        <nz-option [nzCustomContent]="true" [nzValue]="nzValue">
            <div [attr.data-id]="nzValue">{{ nzLabel || nzValue }}</div>
        </nz-option>
    `,
    //encapsulation: ViewEncapsulation.None,
})
export class IrOptionComponent {
    @Input()
    nzValue!: string | number | boolean;

    @Input()
    nzLabel?: string | number | null;
}
