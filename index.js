// toggle icon navbar 
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');





function waitSender (eve){
    eve.preventDefault();
    sendMail();
}

menuIcon.onclick = () =>{
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}


//scroll sections 
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 100;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height){
            //active navbar links
            navLinks.forEach(links =>{
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
            // active sections for animation on scroll
            sec.classList.add('show-animate');

        }
        //if want to use animation that repeats on the scroll use this
        else{
            sec.classList.remove('show-animate');  
        }
    });

    //sticky header 
    let header =  document.querySelector('header');

    header.classList.toggle('sticky', window.scrollY > 100);

    //remove toggle icon and navbar when click navbar links(scroll)
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
    

    // annimation footer on scroll
    let footer = document.querySelector('footer');
    footer.classList.toggle('show-animate',this.innerHeight + this.scrollY >= document.scrollingElement.scrollHeight);
} 


// const getName = document.getElementById("name");
// const getEmail = document.getElementById("email");
// const getPhone = document.getElementById("phone");
// const getSubject = document.getElementById("subject");
// const getMessage = document.getElementById("message");

// function sendMail() {
//     console.log('checkpoint 0');
//     var params = {
//         name : getName.value,
//         email : getEmail.value,
//         phone : getPhone.value,
//         subject : getSubject.value,
//         message : getMessage.value,
//     };
  
//     const serviceID = "service_o3buto8";
//     const templateID = "template_zpj56ri";
//     console.log('checkpoint 1');
//     console.log(params);

//       emailjs.send(serviceID, templateID, params)
//       .then(res=>{
//          document.getElementById("name").value = "";
//          document.getElementById("email").value = "";
//          document.getElementById("phone").value = "";
//          document.getElementById("subject").value = "";
//          document.getElementById("message").value = "";
//           console.log(res);
//           alert("Your message sent successfully!!")
  
//       })
//       .catch(err=>console.log(err));
  
//   }


//   const sendMail = () => {
//     console.log('checkpoint 0');

//     // Collecting values from the input fields
//     const params = {
//         name: document.getElementById('name').value,
//         email: document.getElementById('email').value,
//         phone: document.getElementById('phone').value,
//         subject: document.getElementById('subject').value,
//         message: document.getElementById('message').value,
//     };

//     const serviceID = "service_o3buto8";
//     const templateID = "template_zpj56ri";
//     console.log('checkpoint 1');
//     console.log(params);

//     // Sending the email using EmailJS
//     emailjs.send(serviceID, templateID, params)
//         .then(res => {
//             // Clear the input fields after successful submission
//             document.getElementById("name").value = "";
//             document.getElementById("email").value = "";
//             document.getElementById("phone").value = "";
//             document.getElementById("subject").value = "";
//             document.getElementById("message").value = "";
//             console.log(res);
//             alert("Your message sent successfully!!");
//         })
//         .catch(err => console.log(err));
// };





document.addEventListener("DOMContentLoaded", () => {
    const getName = document.getElementById("name");
    const getEmail = document.getElementById("email");
    const getPhone = document.getElementById("phone");
    const getSubject = document.getElementById("subject");
    const getMessage = document.getElementById("message");

    console.log(getName);

    const sendMail = () => {
        console.log('checkpoint 0');
        if (!getName || !getEmail || !getPhone || !getSubject || !getMessage) {
            console.error("One or more elements are not found in the DOM.");
            return;
        }

        var params = {
            name: getName.value,
            email: getEmail.value,
            phone: getPhone.value,
            subject: getSubject.value,
            message: getMessage.value,
        };

        const serviceID = "service_o3buto8";
        const templateID = "template_zpj56ri";
        console.log('checkpoint 1');
        console.log(params);

        emailjs.send(serviceID, templateID, params)
            .then(res => {
                // Clear the input fields after successful submission
                getName.value = "";
                getEmail.value = "";
                getPhone.value = "";
                getSubject.value = "";
                getMessage.value = "";
                console.log(res);
                alert("Your message sent successfully!!");
            })
            .catch(err => console.log(err));
    };

    // Assuming you have a form submission handler
    document.querySelector("form").onsubmit = (event) => {
        event.preventDefault(); // Prevent the default form submission
        sendMail(); // Call the sendMail function
    };
});
