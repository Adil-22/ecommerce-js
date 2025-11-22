
let herosection=document.querySelector(".herosection");
let shops=document.querySelector(".shops");
let Girlsshops=document.querySelector(".Girlsshops");
 let body=document.querySelector("body");
let shopsBtn=document.querySelector(".shopsBtn");
let blogs=document.querySelector(".blogs");
let footer=document.querySelector(".footer");
let mainDiv=document.querySelector(".maindiv")


  let shopsData=[
  {selector:".shopBox1",image:"shirt1.png",price:"$22"},
  {selector:".shopBox2",image:"tshirt.png",price:"$20"},
  {selector:".shopBox3",image:"jeans.png",price:"$25"},
  {selector:".shopBox4",image:"tshirt1.png",price:"$18"},
  {selector:".shopBox5",image:"girlstop.png",price:"$30"},
  {selector:".shopBox6",image:"kurti.png",price:"$35"},
  {selector:".shopBox7",image:"tshirtg.png",price:"$31"},
  {selector:".shopBox8",image:"kurti1.png",price:"$41"}
  ];

  
   function handleClick(imageUrl,price){
    herosection.style.display="none";
    shops.style.display="none";
    Girlsshops.style.display="none";
    blogs.style.display="none";
    footer.style.display="none";
    let mainDiv=document.createElement("div");
    body.appendChild(mainDiv);
    mainDiv.style.height="700px";
    mainDiv.style.width="100%";
    mainDiv.style.marginTop="100px";
    mainDiv.style.display="flex";
    

    let divleft=document.createElement("div");
    mainDiv.appendChild(divleft);
    divleft.style.height="400px";
    divleft.style.width="50%"
    divleft.style.marginTop="100px"

   let divleftImage=document.createElement("div");
       divleft.appendChild( divleftImage)
       divleftImage.style.height="350px";
       divleftImage.style.width="300px";
       divleftImage.style.marginTop="30px";
       divleftImage.style.marginLeft="100px";
       divleftImage.style.backgroundImage=`url('${imageUrl}')`;
       divleftImage.style.backgroundSize="cover";
       divleftImage.style.position="fixed";
       divleftImage.style.marginLeft="200px"
       divleftImage.style.marginTop="10px"
       divleftImage.style.borderRadius="20px"

    let divright=document.createElement("div");
    mainDiv.appendChild(divright);
    divright.style.height="550px";
    divright.style.width="50%"
   
    let divRightText=document.createElement("div");
    divright.appendChild(divRightText);
    divRightText.style.height="350px";
    divRightText.style.width="450px";
    divRightText.style.marginTop="100px";
     divRightText.style.position="fixed";
    let h1=document.createElement("h1");
    divRightText.appendChild(h1);
    h1.innerText="Eshop Offer : Trending Shop Now";
    h1.style.fontSize="30px";

      let h3=document.createElement("h3");
      divRightText.appendChild(h3);    
      h3.innerText="Special Price";
      h3.style.fontWeight="400";
      h3.style.paddingTop="10px";
      h3.style.fontSize="25px";

     let h2=document.createElement("h2");
      divRightText.appendChild(h2); 
       h2.innerText=`${price}`;
      h2.style.fontWeight="400";
      h2.style.paddingTop="10px";
      h2.style.fontSize="25px";

      let p=document.createElement("p");
      divRightText.appendChild(p); 
      p.innerText="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Minus, eligendi velit. Tempora excepturi at nulla exercitationem quos doloribus dolorum, quo quidem pariatur architecto. Id, nesciunt. Quasi ipsam repellendus deleniti totam!"
      p.style.fontWeight="300";
      p.style.paddingTop="10px";

      let button = document.createElement("button");
      divRightText.appendChild(button);
      button.innerText="Back";
      button.style.height="50px";
      button.style.width="150px";
      button.style.border="none";
      button.style.backgroundColor="sienna";
      button.style.marginTop="20px";
      button.style.borderRadius="20px";
      button.style.color="white";
      button.style.fontSize="20px"; 

       button.addEventListener("click",function(){
        herosection.style.display="flex";
        shops.style.display="block";
        Girlsshops.style.display="block";
        blogs.style.display="block";
         footer.style.display="flex";
        }) 

      
      
    let button2 = document.createElement("button");
      divRightText.appendChild(button2);
      button2.innerText="Add To Cart";
      button2.style.height="50px";
      button2.style.width="150px";
      button2.style.border="none";
      button2.style.backgroundColor="sienna";
      button2.style.marginTop="20px";
      button2.style.borderRadius="20px";
      button2.style.color="white";
      button2.style.fontSize="20px";  
      button2.style.marginLeft="20px";

     
      
      button2.addEventListener("click",function(){
      
           let cart=document.createElement("div");
             mainDiv.appendChild(cart);
           herosection.style.display="none";
           shops.style.display="none";
            Girlsshops.style.display="none";
              blogs.style.display="none";
             footer.style.display="none";
             
             cart.style.height="800px";
             cart.style.width="100%";
             cart.style.marginTop="20px";

         let cart1=document.createElement("h1");
             cart.appendChild(cart1);
            cart1.style.height="500px";
             cart1.style.width="100%";
             cart1.style.marginTop="100px";
              cart1.innerText="Product is successfully Added to cart ";
            cart1.style.color="white";
            cart1.style.fontSize="100px"
            cart1.style.marginTop="100px";
   
        }) 

    

      }

 shopsData.forEach((shops=>{
  let shopsBox=document.querySelector(shops.selector);
  shopsBox.addEventListener("click",()=>handleClick(shops.image,shops.price))
 }))

 document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
     anchor.addEventListener("click",function(e){
      e.preventDefault();
      document.querySelectorAll('a[href^="#"]').forEach(nav=>{
        nav.style.color="";
      })
      this.style.color="sienna";
      document.querySelector(this.getAttribute('href')).
      scrollIntoView({
      })
      behavior:"smooth"
    })
  })

 let nav=document.querySelector(".nav")
  let about=document.querySelector(".about");
  about.addEventListener("click",function(){
   
    let aboutdiv=document.createElement("div");
    body.appendChild(aboutdiv);
   
     herosection.style.display="none";
    shops.style.display="none";
    Girlsshops.style.display="none";
    blogs.style.display="none";
    footer.style.display="none";
    aboutdiv.style.height="500px";
    aboutdiv.style.width="100%";
    aboutdiv.style.backgroundColor="black";
    aboutdiv.style.marginTop="100px";
    let aboutdivTop =document.createElement("div");
    aboutdiv.appendChild(aboutdivTop);
    aboutdivTop.style.height="300px";
    aboutdivTop.style.width="100%";
    aboutdivTop.style.backgroundColor="white";
    aboutdivTop.innerHTML=`<h1># Know Us</h1>`;
     aboutdivTop.style.color="black";
      aboutdivTop.style.fontSize="100px"
      aboutdivTop.style.marginTop="100px";

  })

  
  let contact=document.querySelector(".contact")

  contact.addEventListener("click",function(){
     let contactdiv=document.createElement("div");
    body.appendChild(contactdiv);
   
     herosection.style.display="none";
    shops.style.display="none";
    Girlsshops.style.display="none";
    blogs.style.display="none";
    footer.style.display="none";
   contactdiv.style.height="500px";
    contactdiv.style.width="100%";
    contactdiv.style.backgroundColor="black";
    contactdiv.style.marginTop="100px";
    let contactdivTop =document.createElement("div");
    contactdiv.appendChild(contactdivTop);
   contactdivTop.style.height="300px";
    contactdivTop.style.width="100%";
    contactdivTop.style.backgroundColor="white";
   contactdivTop.innerHTML=`<h1># contact Us</h1>`;
    contactdivTop.style.color="black";
     contactdivTop.style.fontSize="100px"
     contactdivTop.style.marginTop="100px";


  })