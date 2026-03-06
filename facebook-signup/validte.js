$(document).ready(function(){
  $('#signup1').validate({// validate is function imported one ({}) we should give like this 
    rules:{//ruels:{}are important only add name
        fname:{//inside ruels we have to write fname=name which we decalered in html page
          required:true,//requried is important
          minlength:5,//rules atleat type above 5 leter
        
        },
        sname:{
          required:true,
          minlength:3,
        },
        mobile:{
          required:true,

        },
        password:{
          required:true,
          minlength:8,
        },
        day:{
          required:true,
        },
        month:{
          required:true,
        },
        year:{
          required:true,
        }
       
    },
    messages:{// coustimize message
      fname:{
        required:"please enter the fname",
        minlength:"enter atleat 5 character"
      }
    }
  }) 
  
  
});


//jquery mostsly used for validate form
