import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { MAX_QUANTITY, PRINT_SIZES, PRODUCTS, clampQuantity, getQuote } from './pricing';

const COLOURS = [
  { name: 'White', fill: '#f7f7f4', print: '#1e2b3c' },
  { name: 'Navy', fill: '#2b3d55', print: '#ffffff' },
  { name: 'Teal', fill: '#1f7a8c', print: '#ffffff' },
  { name: 'Amber', fill: '#f2a93b', print: '#1e2b3c' },
];

/** Simple marks drawn in a 60×60 box centred on 0,0. */
const LOGOS = [
  { name: 'Star', path: 'M0-30Q4-4 30 0Q4 4 0 30Q-4 4-30 0Q-4-4 0-30z' },
  { name: 'Peak', path: 'M-30 22L-8-22L7 6L14-6L30 22z' },
  {
    name: 'Rings',
    path: 'M-28 0a18 18 0 1 0 36 0a18 18 0 1 0-36 0zM-8 0a18 18 0 1 0 36 0a18 18 0 1 0-36 0z',
  },
  { name: 'Bars', path: 'M-26 4h13v22h-13zM-6.5-10h13v36h-13zM13-26h13v52h-13z' },
];

/** Where the logo sits on each product. */
const PRINT_AREA = { tee: '180 152', mug: '165 165', tote: '180 205' };

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

@Component({
  selector: 'app-demo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './demo.html',
  styleUrl: './demo.scss',
})
export class Demo {
  protected readonly products = PRODUCTS;
  protected readonly sizes = PRINT_SIZES;
  protected readonly colours = COLOURS;
  protected readonly logos = LOGOS;
  protected readonly maxQuantity = MAX_QUANTITY;

  protected readonly product = signal<(typeof PRODUCTS)[number]>(PRODUCTS[0]);
  protected readonly colour = signal(COLOURS[1]);
  protected readonly logo = signal<(typeof LOGOS)[number] | null>(LOGOS[0]);
  protected readonly size = signal<(typeof PRINT_SIZES)[number]>(PRINT_SIZES[1]);
  protected readonly quantity = signal(80);

  protected readonly quote = computed(() =>
    getQuote(this.quantity(), this.product().unit, this.logo() ? this.size().unit : null),
  );
  protected readonly logoTransform = computed(
    () => `translate(${PRINT_AREA[this.product().id]}) scale(${this.size().scale})`,
  );

  protected setQuantity(input: HTMLInputElement): void {
    this.quantity.set(clampQuantity(input.valueAsNumber));
    // Show the corrected number even when the clamped value has not changed.
    input.value = String(this.quantity());
  }

  protected format(cents: number): string {
    return money.format(cents / 100);
  }
}
