import { Component, EventEmitter, output} from '@angular/core';
import { FormsModule } from '@angular/forms';
import Point from '@arcgis/core/geometry/Point';

@Component({
  selector: 'app-locator',
  imports: [FormsModule],
  templateUrl: './locator.html',
  styleUrl: './locator.css',  
})
export class Locator {

  Latitude !: number;
  Longitude !: number;
  locate = output<Point>();
  // onLocate = output<{ lat: number, lon: number }>();

  Locate() {
    if (this.Latitude && this.Longitude) {
      console.log("Child!");
      console.log(this.Latitude);
      console.log(this.Longitude);
      
      const point = new Point({
        longitude : this.Longitude,
        latitude : this.Latitude})
        console.log(point)
      this.locate.emit(point)
      console.log("emit laew kub");
    }
  }
}
