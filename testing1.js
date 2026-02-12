//let age=18;
//let mage=5;
//
//function checkAge(age, mage)                                 {
//    if (age>=18){return ("True");                            }
//    else        {return ("Did your parents say it's ok?");   }
//                                                             }
//
//function cAge(age, mage)                                     {
//    if (age>=18){return ("True");                            }
//                {return ("Did your parent's let you?");      }
//                                                             }


//function checkAge(age)
//                                                               }
//if (age > 18)                                                  {
//    return true;                                               }
//    else                                                       {
//    return confirm('Did parents allow you?');                  }
//                                                               }

//function checkAge(age, mage)                                           {
//    return (age>=18) ? true : confirm("Did your parent's let you");    }
//
//function checkAge(age, mage)                                           {
//    return (age>=18) || confirm("Did your parent's let you?");         }
//
//


//function min(a, b)                                              {
//    if (a>b) {return b;} else {return a;}                       }
//
//function min(a, b)                                              {
//    return a>b ? b:a;                                           }
//
//function min(a, b)                                              {
//    return a>b || b                                             }


function pow(a, b)                                                {
    let     result=a**b;
    return  result;                                               }                                                        

let a=prompt("First number? ",''  );
let b=prompt("Second number? ", '');

if   (b<1)                                                         {
      alert(`Power ${b} is not supported, use a positive integer`);}
else {alert(pow(a, b));                                           }    
