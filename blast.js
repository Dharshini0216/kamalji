function openMemory(){

    // hide doll

    let doll = document.querySelector(".pixel-girl");

    doll.style.animation = "dollHide 1s forwards";


    // start photo blast after doll disappears

    setTimeout(()=>{


        let photos=[

       
        "images/pic12.jpg",
        "images/pic7.jpg",
        "images/pic8.jpg",
        "images/pic9.jpg",
        "images/pic10.jpg",
        "images/pic16.jpg",
        "images/pic11.jpg",
        "images/pic8.jpg",
        "images/pic9.jpg",
        "images/pic10.jpg",
        "images/pic16.jpg",
        "images/pic11.jpg",
         "images/pic12.jpg",
        "images/pic7.jpg",
        "images/pic8.jpg",
        "images/pic9.jpg",
         "images/pic8.jpg",
        "images/pic9.jpg",
        "images/pic10.jpg",
        "images/pic16.jpg",
        "images/pic11.jpg",
         "images/pic12.jpg",






        ];


        let area=document.getElementById("photoBlast");


        for(let i=0;i<40;i++){


            let img=document.createElement("img");


            img.src =
            photos[Math.floor(Math.random()*photos.length)];


            img.className="photo";


            img.style.setProperty(
            "--x",
            Math.random()*90+"%"
            );


            img.style.setProperty(
            "--y",
            Math.random()*90+"%"
            );


            area.appendChild(img);


        }



        // Birthday popup

        setTimeout(()=>{

            document.getElementById("birthday")
            .style.display="block";


        },2500);



    },1000);


}