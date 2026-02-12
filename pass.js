const readline = require('readline');
const {Command}= require('commander');
 
const prog     = new Command();
const r        = readline.createInterface({
      input    : process.stdin,
      output   : process.stdout
});


//const r1=readline.createInterface({
//    input : process.stdin,
//    output: process.stdout
//});
//
//r1.question('What is your name? ', (name) => {
//    console.log(`Hello, ${name}!`);
//r1.close();
//});



//const r2=readline.createInterface({
//    input : process.stdin,
//    output: process.stdout
//});

prog
    .option('-s, --password    <password>', 'Set a password: ')
    .option('-p, --getPassword <password>', 'Type in the password: ')
    .action(() =>
	    {
		const options=prog.opts();
		if   (options.password)
	    {
  r.question(            'The password is set',     (pwd)=>
            {   let       myPwd=String(pwd);
  r.close   ();
	    }
	    );
	
            }
		else    ( options.getPassword)
	    {
  r.question(            'Type in your password: ', (pass)=>
	    {   let       myPass=     String(pass);
                if      ( myPass===   myPwd)
{console.log            ('Riktig svar');}
		else
{console.log            ('Feil svar'  );}
  r.close   ();
	    }); }});
	    



//r.question('Set the password: ', (pwd)=>{
//    let myPwd=String(pwd);
//    r.close();
//});
//
//r.question('Password?: ', (pass)=>
//    {
//    let  myPass=String    (pass);
//    if  (myPass===pwd)    {console.log('Riktig svar');}
//    else                  {console.log('Feil Svar');}
//    r.close();
//    }
//);
    



//r.question('Set password: ', (word)=> {
//    let myWord=String(word);
//    console.log('The new password is: ' + myWord);
//    r.close();
//});
//
//r.question('Password?: ', (pass)=> {
//    let myPass=String(pass);
//    if  (myPass===myWord){
//	console.log('Riktig');
//    }else{
//	console.log('Feil');
//	r.close();
//    }});


//let greeting='What is the password?: ';
//console.log(greeting);
let pwd='Hei123'
//console.log(pwd);
//console.log(typeof pwd);
//console.log('Hei124'===pwd);
