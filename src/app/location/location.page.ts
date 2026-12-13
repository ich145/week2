import {
  AfterViewInit,
  Component,
  OnDestroy,
} from '@angular/core';
import * as L from 'leaflet';
import { interval, Subscription } from 'rxjs';
import { LocationService, SharedLocation } from './location.service';

const UPDATE_INTERVAL_MS = 5000;
const SHARE_TOKEN_PATTERN = /^[a-f0-9]{64}$/;

@Component({
  selector: 'app-location',
  templateUrl: './location.page.html',
  styleUrls: ['./location.page.scss'],
  standalone: false,
})
export class LocationPage implements AfterViewInit, OnDestroy {
  shareToken = '';
  friendToken = '';
  isSharing = false;
  isTracking = false;
  isLocationStale = false;
  friendLocation?: SharedLocation;
  shareStatus = '';
  errorMessage = '';

  private map?: L.Map;
  private friendMarker?: L.Marker;
  private shareTimer?: Subscription;
  private trackingTimer?: Subscription;
  private publishSubscription?: Subscription;
  private isPublishing = false;

  constructor(private readonly locationService: LocationService) {}

  ngAfterViewInit(): void {
    this.map = L.map('map').setView([0, 0], 2);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(this.map);
  }

  ngOnDestroy(): void {
    this.stopSharingLocally();
    this.stopTracking();
    this.map?.remove();
  }

  ionViewDidEnter(): void {
    this.map?.invalidateSize();
  }

  ionViewWillLeave(): void {
    this.stopSharingLocally();
    this.stopTracking();
    if (this.shareStatus.startsWith('Sharing location updates')) {
      this.shareStatus = 'Location sharing paused because you left this page.';
    }
  }

  createShareToken(): void {
    const bytes = globalThis.crypto.getRandomValues(new Uint8Array(32));
    this.shareToken = Array.from(bytes, (byte) =>
      byte.toString(16).padStart(2, '0'),
    ).join('');
    this.shareStatus = 'Share this key privately with the person you trust.';
    this.errorMessage = '';
  }

  startSharing(): void {
    if (!this.shareToken) {
      this.createShareToken();
    }

    if (!navigator.geolocation) {
      this.errorMessage = 'Location services are not supported on this device.';
      return;
    }

    this.errorMessage = '';
    this.isSharing = true;
    this.shareStatus = 'Waiting for your device location permission...';
    this.publishCurrentLocation();
    this.shareTimer = interval(UPDATE_INTERVAL_MS).subscribe(() => {
      this.publishCurrentLocation();
    });
  }

  stopSharing(): void {
    this.stopSharingLocally();
    this.shareStatus = 'Location sharing stopped on this device.';
    if (!this.shareToken) {
      return;
    }

    const removeStoredLocation = () => {
      this.locationService.stopSharing(this.shareToken).subscribe({
        next: () => {
          this.shareStatus = 'Sharing stopped and the stored location was removed.';
        },
        error: () => {
          this.errorMessage =
            'Sharing stopped on this device, but the server could not remove the last location.';
        },
      });
    };
    if (this.publishSubscription && !this.publishSubscription.closed) {
      this.publishSubscription.add(removeStoredLocation);
    } else {
      removeStoredLocation();
    }
  }

  startTracking(): void {
    const token = this.friendToken.trim();
    if (!SHARE_TOKEN_PATTERN.test(token)) {
      this.errorMessage = 'Enter the 64-character sharing key from your friend.';
      return;
    }

    this.stopTracking();
    this.errorMessage = '';
    this.isTracking = true;
    this.readFriendLocation(token);
    this.trackingTimer = interval(UPDATE_INTERVAL_MS).subscribe(() => {
      this.readFriendLocation(token);
    });
  }

  stopTracking(): void {
    this.trackingTimer?.unsubscribe();
    this.trackingTimer = undefined;
    this.isTracking = false;
    this.friendLocation = undefined;
    this.friendMarker?.remove();
    this.friendMarker = undefined;
  }

  private publishCurrentLocation(): void {
    if (!this.isSharing || this.isPublishing) {
      return;
    }

    this.isPublishing = true;
    navigator.geolocation.getCurrentPosition(
      (position) => {
        if (!this.isSharing) {
          this.isPublishing = false;
          return;
        }

        this.publishSubscription = this.locationService
          .updateLocation(
            this.shareToken,
            position.coords.latitude,
            position.coords.longitude,
          )
          .subscribe({
            next: () => {
              this.isPublishing = false;
              if (this.isSharing) {
                this.shareStatus = `Sharing location updates every ${UPDATE_INTERVAL_MS / 1000} seconds.`;
                this.errorMessage = '';
              }
            },
            error: () => {
              this.isPublishing = false;
              if (this.isSharing) {
                this.errorMessage = 'Could not send your location to the server.';
              }
            },
          });
      },
      (error) => {
        this.isPublishing = false;
        this.errorMessage = `Could not get your location: ${error.message}`;
      },
      { enableHighAccuracy: true, maximumAge: 0, timeout: 15000 },
    );
  }

  private readFriendLocation(token: string): void {
    this.locationService.getLocation(token).subscribe({
      next: (location) => {
        this.friendLocation = location;
        this.isLocationStale =
          Date.now() - new Date(location.updatedAt).getTime() >
          UPDATE_INTERVAL_MS * 3;
        this.updateFriendMarker(location);
        this.errorMessage = '';
      },
      error: () => {
        this.errorMessage =
          'Could not read the shared location. Check the key and API connection.';
      },
    });
  }

  private updateFriendMarker(location: SharedLocation): void {
    if (!this.map) {
      return;
    }

    const coordinates: L.LatLngExpression = [
      location.latitude,
      location.longitude,
    ];
    if (this.friendMarker) {
      this.friendMarker.setLatLng(coordinates);
    } else {
      this.friendMarker = L.marker(coordinates).addTo(this.map);
    }

    this.map.setView(coordinates, Math.max(this.map.getZoom(), 15));
  }

  private stopSharingLocally(): void {
    this.isSharing = false;
    this.shareTimer?.unsubscribe();
    this.shareTimer = undefined;
  }
}
