let environmentTitle = "CYB3R4TR3SS";


let environmentElements = ["curtain", "dust", "warm floor", "half-open door"];


let mainEntity = {
   name: "0RANG3",
   type: "AL13N D0G ANG3L",
   moods: ["H4PPY :3", "S4D ;(", "3XC1T3D!! >:D", "M4D >:(", "S1LLY xP"],
   isMoving: true,
   favoriteElement: environmentElements[1]
};








$("#Title").click(function () {
   $(".textbox p4").html("CYBER4TR3SS");
   $(".textbox h2").html("T1TL3");
});


// entity button
$("#Entity").click(function () {
   $(".textbox p4").html("MY N4M3 1Z 0RANG3! 1 4M AN AL13N D0G ANG3L!!~ 1 LUV MY FR13NDZ!!");
   $(".textbox h2").html("WH0 4M 1?");
});




// mood button
let count = 0;


$("#Mood").click(function () {
   let arrayPosition = count - 1;
   let currentMood = mainEntity.moods[arrayPosition];
   count = count + 1; //add one click to count
   let message = currentMood;
   $(".textbox p4").html(message);
   $(".textbox h2").html("H0W D0 1 F33L?");


   console.log(count);
   console.log(arrayPosition);
   console.log(currentMood);


   //resent count to 0 after finishing the array of moods
   if (count > 5) {
       count = 0;
   }
});


//click count button
$("#ClickCount").click(function () {
   count = count + 1;
   $(".textbox p4").html("1 H4V3 CL1CK3D " + count + " T1M3S!");
   $(".textbox h2").html("H0W M4NY T1M3S H4V3 1 CL1CK3D?");


   console.log(count);
});


//button to prompt user's favorite color and responds accordingly
//User Variable
function askColor(whatColor) {
   let userColor = prompt("What's your favorite color? Pink, Yellow, or Cyan?");


   //if Pink, Yellow, or Cyan is typed, say this under button
   if (userColor == "Pink" || userColor == "Yellow" || userColor == "Cyan") {
       //change html text
       $("#color-output").html("Y4Y! I LUV " + userColor + " 2!!! ;D");
       //change css background color
       $("#color-output").css("background-color", userColor);
       if (userColor == "Pink") {
           //userColor = Pink
           $("#furryoc").css("background-color", "rgb(255, 0, 89)");
           $("#furryoc").css("border-color", "rgb(255, 0, 89)");
           $("#furryoc").css("border-style", "solid");
           $("#furryoc").css("border-width", "2px 600px");
       }
       else if (userColor == "Yellow") {
           //userColor = Yellow
           $("#furryoc").css("background-color", "rgb(255, 255, 0)");
           $("#furryoc").css("border-color", "rgb(255, 255, 0)");
           $("#furryoc").css("border-style", "solid");
           $("#furryoc").css("border-width", "2px 600px");
       }
       else if (userColor == "Cyan") {
           userColor = "url('cyanbackground.jpg')";
           //userColor = Cyan
           $("#furryoc").css("background-color", "rgb(0, 255, 234)");
           $("#furryoc").css("border-color", "rgb(0, 255, 234)");
           $("#furryoc").css("border-style", "solid");
           $("#furryoc").css("border-width", "2px 600px");
       }


   }
   //if color other than those three typed, say this under button
   else {
       $("#color-output").html("W0W TH4TZ A C00L C0L0R!");
        $("#furryoc").css("background-color", "transparent");
           $("#furryoc").css("border-color", "transparent");
           $("#furryoc").css("border-style", "solid");
           $("#furryoc").css("border-width", "2px");


   }




}


//Calls previous function, and sets the correct answer with askColor
$("#color-button").click(function () {
   askColor();
});
