// script.js

(function initLoginFlow(){

  const onReady = (fn) => {

    if(document.readyState === 'loading'){
      document.addEventListener('DOMContentLoaded', fn, { once:true });
    }else{
      fn();
    }

  };

  onReady(() => {

    // PASSWORD TOGGLE
    const eyeBtn = document.getElementById('eyeBtn');
    const pwInput = document.getElementById('password');

    const eyeOff = document.getElementById('eyeOff');
    const eyeOn = document.getElementById('eyeOn');

    if(eyeBtn){

      eyeBtn.addEventListener('click', () => {

        const hidden = pwInput.type === 'password';

        pwInput.type = hidden ? 'text' : 'password';

        eyeOff.style.display = hidden ? 'none' : 'inline';
        eyeOn.style.display = hidden ? 'inline' : 'none';

      });

    }

    // LOGIN BUTTON
    const loginBtn = document.querySelector('.login-btn');

    if(loginBtn){

      loginBtn.addEventListener('click', () => {

        const email =
          document.getElementById('email').value.trim();

        const password =
          document.getElementById('password').value.trim();

        if(!email || !password){

          alert('Please enter email and password.');
          return;
        }

        alert('Login Successful ✨');

      });

    }

  });

})();