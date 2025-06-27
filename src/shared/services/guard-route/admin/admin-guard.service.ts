import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, GuardResult, MaybeAsync, Router, RouterStateSnapshot } from '@angular/router';
import { ToasterService } from '../../../../app/toastr/toaster.service';
import { report } from '../../../message/report';
import { AuthService } from '../../auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AdminGuardService implements CanActivate {

  constructor(
    private toastrService: ToasterService,
    private router: Router,
    private authService: AuthService
  ) { }
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): MaybeAsync<GuardResult> {

    const isAuth = this.authService.isAuthenticated();
    const role = this.authService.getRole();
    
    if (!isAuth) {
      localStorage.removeItem('token');
      localStorage.removeItem('role');
      this.toastrService.warning(report.type.warning, report.message.error);
      this.router.navigate(['login']);
      return false;
    }
    if (role !== route.data['role']) {
      this.toastrService.warning(report.type.warning, report.message.error);
      this.router.navigate(['login']);
      return false;
    }

    return true;
  }

}
