import { Injectable } from '@angular/core';

@Injectable({

    providedIn: 'root'

})

export class ToastService {
    async present(message) {
        const toast = document.createElement('ion-toast');
        toast.message = message;
        toast.duration = 2000;
        document.body.appendChild(toast);
        await toast.present();
        toast.addEventListener('didDismiss', () => toast.remove());
    }

}