import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'CH Moulay Youssef - Medical Portal';
  
  appointments = [
    { time: '09:00', patient: 'Ahmed B.', service: 'Cardiology', status: 'Confirmed' },
    { time: '10:30', patient: 'Khadija M.', service: 'Radiology', status: 'Pending' }
  ];
}
