
// jquery - Jquery is javascript libary that sepcifies dom manipulation and event handling

// here start with $-->to select selctor 



$(document).ready(function(){
    $('#testbtn').click(function(){
        //alert('enna ethuku kupta')
         $('.box').toggle(3000);// here animation worked here 
         
    });
    $('.box').mouseenter(function(){
        $(this).css({"background-color":"red"})// this used for mela box erukaratha na use pandra nu define and reuse
    });
     $('.box').mouseleave(function(){
        $(this).css({"background-color":"aqua"})
    });


   $('#name').blur(function(){//blur used for validate
    var userinput=$(this).val()// userinput vangaroo.val vachi

    if(userinput.length < 3){// enter a string.length then this one find length
       $('.error').show()// its show error 
    }
   })

   




})