import { Component, signal, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import '@arcgis/map-components/components/arcgis-map'; // map component
import { ArcgisMap } from '@arcgis/map-components/components/arcgis-map';
import MapImageLayer from '@arcgis/core/layers/MapImageLayer';
import Graphic from '@arcgis/core/Graphic';
import Point from '@arcgis/core/geometry/Point';
import SimpleMarkerSymbol from '@arcgis/core/symbols/SimpleMarkerSymbol';
import '@arcgis/map-components/components/arcgis-zoom';
import '@arcgis/map-components/components/arcgis-layer-list';
import '@arcgis/map-components/components/arcgis-legend';
import '@arcgis/map-components/components/arcgis-scale-bar'
import { Locator } from './locator/locator';

@Component({
  selector: 'app-root',
  imports: [Locator],
  templateUrl: './app.html',
  styleUrl: './app.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA], // This is required since arcgis-map is non-Angular component
})

export class App {
  mapComponent!: ArcgisMap;

  recieveLocation(point:Point){
    console.log("Parents!");
  }

  arcgisViewReadyChange(event: CustomEvent) {
    // The view is ready, add additional functionality below
    console.log('Map is ready');
    this.mapComponent = event.target as ArcgisMap;
    // Pan map to specified [lon,lat]
    this.mapComponent.view.goTo([100, 13]);

    // Add USA Layer
    const USALayer = new MapImageLayer({
      url: 'https://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer',
    });
    this.mapComponent.map!.add(USALayer);

    // Add point graphic
    const point = new Point({
      longitude: 100,
      latitude: 13,
    });
    const marker = new SimpleMarkerSymbol({
      color: [255, 0, 0],
      outline: {
        color: 'white',
        width: 1,
      },
    });
    const pointGraphic = new Graphic({
      geometry: point,
      symbol: marker,
      attributes: {
        title: 'My Point',
      },
    });
    this.mapComponent.view.graphics.add(pointGraphic);

    // Add event on click
    this.mapComponent.view.on('click', (event) => {
      console.log('Clicked', event);
      this.mapComponent.view.goTo(event.mapPoint);
    });
  }
}
