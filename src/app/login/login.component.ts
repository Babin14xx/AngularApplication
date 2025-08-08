import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  username: string = '';
  password: string = '';
  loginForm:FormGroup;
  constructor(private authService: AuthService, private router: Router,private loginFB:FormBuilder) {
    this.loginForm=this.loginFB.group({
      userName:['',Validators.required],
      password:['',Validators.required],
     })
  }

  ngOnInit(): void {}

  onLogin(): void {
    if(this.loginForm.invalid){
      console.log("invalid")
      return;
    }
    const credentials = {
      username: this.loginForm.value.userName,
      password: this.loginForm.value.password
    };

    this.authService.login(credentials).subscribe(
      (res: any) => {
        console.log(res,res.accessToken)
          localStorage.setItem('token', res.accessToken); 
        
        alert('Login successful!');
        this.router.navigate(['/dashboard']);
      },
      (error) => {
        alert('Login failed! Please check your credentials.');
        console.error(error);
      }
    );
  }
}
