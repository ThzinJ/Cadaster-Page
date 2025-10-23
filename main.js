const infoAccountEmail = document.querySelector('#email');
const infoAccountPassword = document.querySelector('#senha');
const infoAccountConfirmPassword = document.querySelector('#confirmpass');
const click = document.querySelector('button');

click.addEventListener('click', () => {
   const password = infoAccountPassword.value;
   const confirmPassword = infoAccountConfirmPassword.value;
   const email = infoAccountEmail.value;

   if (password === '' || confirmPassword === '' || email === '') {
      alert('Preencha todos os campos!');
   } 
   else if (password === confirmPassword) {
      alert('Criou a conta com sucesso!');
   }
   else {
      alert('Senhas não coincidem');
   }
});
