/*
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-input-text',
  templateUrl: './input-text.component.html',
  styleUrl: './input-text.component.scss',
})
export class InputTextComponent {
  @Input() exId: string;
  @Input() exLabel: string;
  @Input() exPlaceholder: string;
  @Input() exIconConfig: string;
  @Input() exIconAlign: ExInputIconAlign;
  @Input() exFixedInfo: string;
  @Input() exFixedInfoAlign: ExInputFixedInfoAlign;
  @Input() exHint: string;
  @Input() exCaption: string;
  @Input() exMask: string;
  @Input() exMaskValidation: boolean = true;
  @Input() exUseMaskedValue: boolean;
  @Input() exUppercaseValue: boolean = false;
  @Input() exAriaLabel: string;

  iconAlign: typeof ExInputIconAlign = ExInputIconAlign;
  fixedInfoAlign: typeof ExInputFixedInfoAlign = ExInputFixedInfoAlign;

  constructor(private injector: Injector) {
    super(injector);
  }

  ngOnInit(): void {
    super.ngOnInit();

    if (!this.exId) {
      this.exId = this.id;
    }

    if (!this.exMask) {
      this.exMask = '';
    }

    if (!this.exPlaceholder) {
      this.exPlaceholder = '';
    }
  }

  ngAfterViewInit(): void {
    super.ngAfterViewInit();
  }

  ngOnDestroy(): void {
    super.ngOnDestroy();
  }
}
*/
