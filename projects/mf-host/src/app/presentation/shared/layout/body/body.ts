import { loadRemoteModule } from '@angular-architects/native-federation';
import { AfterViewInit, Component, ViewChild, ViewContainerRef, EnvironmentInjector, inject, Type } from '@angular/core';
import { setUser, increment as inc } from '@shared/state';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-body',
    standalone: true,
    imports: [RouterModule],
    templateUrl: './body.html',
    styleUrl: './body.scss',
})
export class BodyComponent implements AfterViewInit {
    @ViewChild('bodyHost', { read: ViewContainerRef }) bodyHost!: ViewContainerRef;
    @ViewChild('bodyHost1', { read: ViewContainerRef }) bodyHost1!: ViewContainerRef;

    private readonly env = inject(EnvironmentInjector);

    async ngAfterViewInit() {
        setUser({ id: 'host', name: 'Ñao' });
        inc();

        // Cargar MFE1
        const remoteModule = await loadRemoteModule('mfe1', './HelloComponent');
        const component = remoteModule?.HelloComponent as Type<unknown> | undefined;

        if (!component || !(component as any).ɵcmp) {
            console.error('HelloComponent no encontrado o no es un componente Angular:', Object.keys(remoteModule || {}));
            return;
        }

        this.bodyHost.createComponent(component, { environmentInjector: this.env });

        // Cargar mfe-user solo si existe y expone './Component'
        try {
            const remoteUser = await loadRemoteModule('mfe-user', './Component');
            const userCmp = remoteUser?.App as Type<unknown> | undefined; // usar App
            if (userCmp && (userCmp as any).ɵcmp) {
                this.bodyHost1.createComponent(userCmp, { environmentInjector: this.env });
            } else {
                console.warn('mfe-user ./Component no es un componente o no existe:', Object.keys(remoteUser || {}));
            }
        } catch (e) {
            console.warn('mfe-user no disponible:', e);
        }
    }
}