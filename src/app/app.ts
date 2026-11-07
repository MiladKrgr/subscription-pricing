import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  selectedPlan: string = '';

  selectPlan(planName: string) {
    this.selectedPlan = planName;
    alert('پلن انتخاب شد: ' + planName);
  }

  openDiscountPrompt() {
    const code = prompt('کد تخفیف خود را وارد کنید:');
    if (code) {
      alert('کد تخفیف ثبت شد: ' + code);
    }
  }
}
