import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BrandService } from '../brand.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FooterComponent {
  brand = inject(BrandService);
  year = new Date().getFullYear();
}
