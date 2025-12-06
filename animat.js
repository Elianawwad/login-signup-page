
let sides = document.querySelectorAll('.page_left');
let panel1 = document.querySelector('.login_page');
let panel2 = document.querySelector('.signup_page');

function onBackAnimationEnd(event) {
  
  if (event.target.classList.contains('back')) {
    event.target.classList.remove('back');

  }
} 

panel1.addEventListener('animationend', onBackAnimationEnd);
panel2.addEventListener('animationend', onBackAnimationEnd);

sides.forEach((side)=>{
    side.addEventListener('click',()=>{
       
        if(side.classList.contains('signup'))
          {
            side.parentElement.classList.toggle('open');
            if( panel2.classList.contains('open')){
                panel2.classList.remove('back');}
                else {
                     panel2.classList.toggle('back');
                }

            if( panel1.classList.contains('open')){
                panel1.classList.add('back');
                panel1.classList.remove('open');
            }   
              
            
          }
        else if(side.classList.contains('login')){
            side.parentElement.classList.toggle('open');
            if( panel1.classList.contains('open')){
                panel1.classList.remove('back');}
                else {
                    panel1.classList.toggle('back');
                }

            if( panel2.classList.contains('open')){
                panel2.classList.add('back');
                panel2.classList.remove('open');
            }   
        }
    });
});


const form = document.getElementById('form');
const username = document.getElementById('Name_field');
const email = document.getElementById('Email_field');
const password = document.getElementById('password_field');
const password2 = document.getElementById('re_password_field');

form.addEventListener('submit', e => {
    e.preventDefault();

    validateInputs();
});

const setError = (element, message) => {
    const input_container = element.parentElement;
    const errorDisplay = input_container.querySelector('.error');

    errorDisplay.innerText = message;
    input_container.classList.add('error');
    input_container.classList.remove('success')
}

const setSuccess = element => {
    const input_container = element.parentElement;
    const errorDisplay = input_container.querySelector('.error');

    errorDisplay.innerText = '';
    input_container.classList.add('success');
    input_container.classList.remove('error');
};

const isValidEmail = email => {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

const validateInputs = () => {
    const usernameValue = username.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();
    const password2Value = password2.value.trim();

    if(usernameValue === '') {
        setError(username, 'Username is required');
    } else {
        setSuccess(username);
    }

    if(emailValue === '') {
        setError(email, 'Email is required');
    } else if (!isValidEmail(emailValue)) {
        setError(email, 'Provide a valid email address');
    } else {
        setSuccess(email);
    }

    if(passwordValue === '') {
        setError(password, 'Password is required');
    } else if (passwordValue.length < 8 ) {
        setError(password, 'Password must be at least 8 character.')
    } else {
        setSuccess(password);
    }

    if(password2Value === '') {
        setError(password2, 'Please confirm your password');
    } else if (password2Value !== passwordValue) {
        setError(password2, "Passwords doesn't match");
    } else {
        setSuccess(password2);
    }

};
