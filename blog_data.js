
try{

// header
const backLink = document.querySelector("header a");
const subscribe = document.querySelector(".subscribe");
const today = document.querySelector(".today");

// page heading and wrapper
const h1 = document.querySelector("h1");
const body = document.querySelector(".body");

// trending article
const trending = document.querySelector("article.trending");// trending article card
const trendingAnchors = document.querySelectorAll(".trending_page_anchor");// both the iamge and text anchors 
const trendingImg = document.querySelector(".trending_page_anchor img");//img
const trendingDes = document.querySelector(".trending .des");//image description,
const trendingDate = document.querySelector(".trending .date");//
const trendingTitle = document.querySelector(".trending .title");

// read more section
const readMore = document.querySelector(".readmore");
const moreArticles = document.querySelectorAll("article.more");// the array of all article cards
const firstArticle = document.querySelector("#first"); // the first latest article
const secondArticle = document.querySelector("#second");// the 2nd latest article

// all elements across the "more" cards
const moreAnchors = document.querySelectorAll(".more_anchor");// the array of all anchors with img and header being in rotation
const moreImgs = document.querySelectorAll("article.more img");// The array of all images used in the articles,
const moreDates = document.querySelectorAll("article.more .date");// the array of all dates 
const moreTitles = document.querySelectorAll("article.more .title");// the array of all titles, 
const moreDes = document.querySelectorAll(".image_des"); // only #first and #second image description array

let date = Date().split(" ")

today.innerText= date[1]+" "+date[2]+", "+date[3]

subscribe.addEventListener(
    "click",()=>{
let istrue = confirm("Would You Like to Receave Notifications ?");
if(istrue===true){
subscribe.innerText="Subscribed"
subscribe.classList.add("is-subscribed")
subscribe.setAttribute("aria-pressed", "true")
//Send user notifications ,
}
}
)

fetch("./articles.json").then(resp=>resp.json()).then((data)=>{
data.forEach((element, index) => {
    if(element.isTrending===true){
        let trendin = data.splice(index, 1)
trendingAnchors[0].setAttribute("href",element.anchor)
trendingAnchors[1].setAttribute("href",element.anchor)
trendingImg.setAttribute("src",element.imageURL)
trendingDes.innerText = element.imageDes;
trendingDate.innerText = element.date; 
trendingTitle.innerText= element.title;
    }
});
 console.log(data) 
 
 
 for(i=0,k=0; i<16; i+=2,k++){
   for(j=i; j<=i+1; j++){
        moreAnchors[j].setAttribute("href",data[k].anchor)
        console.log(i,j,k)
    }
 }
for (let i=0; i<data.length; i+=1){
//moreArticles[k].style
moreImgs[i].setAttribute("src", data[i].imageURL)
moreDates[i].innerText = data[i].date; 
moreTitles[i].innerText = data[i].title;
if(i<=1){
moreDes[i].innerText=data[i].imageDes 
}
}
});
}catch(err){
console.log("page mismatch error :"+err)
}
/// about page js :
try{

// Header elements
const header = document.querySelector("header");
const quote = document.querySelector(".quote");// we are what we buy 
const profileImage = document.querySelector(".my_img");// my personal image 


// Social media collection
const socials = document.querySelector(".socials");
//const socialItems = socials.querySelectorAll("li");// list of all social lis
const socialLinks = socials.querySelectorAll("a");// social anchors
const socialImages = socials.querySelectorAll("img");// social images,
const socialLis = document.querySelectorAll(".social")
// About section
const aboutSection = document.querySelector("body > section");
const aboutText = aboutSection.querySelector("p");
/*
// Recruitment section
const recruitmentCard = document.querySelector(".recruitment-card");
const recruitmentEyebrow = recruitmentCard.querySelector(".eyebrow");
const recruitmentTitle = document.querySelector("#recruitment-title");
const recruitmentDescription = recruitmentCard.querySelector("div > p:last-child");

// Form elements
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const companyInput = document.querySelector("#company");
const messageInput = document.querySelector("#message");
const submitButton = contactForm.querySelector('button[type="submit"]');
const formMessage = document.querySelector("#form-message");

// Form fields collection
const formFields = contactForm.querySelectorAll(".field");
const labels = contactForm.querySelectorAll("label");
const inputs = contactForm.querySelectorAll("input");
const textareas = contactForm.querySelectorAll("textarea");*/
document.querySelectorAll(".social").forEach(li =>{li.style.display ="none"})
fetch("./personal.json").then(resp=>resp.json()).then(data=>{
    profileImage.setAttribute("src", data.personal.about_page_picture)
    data.personal.socials.forEach((channel, index)=>{
document.querySelectorAll(".social")[index].style.display="flex"
document.querySelectorAll(".social_anchors")[index].setAttribute("href", channel.anchor_profile
)
socialImages[index].setAttribute("src", channel.anc_icon
)
    })
console.log(data)

})

}catch(e){
console.log("page mismatch error " + e)
}

try{
/// index.html page js 
// Main structure
const data = document.querySelector("data");
const header = document.querySelector("header");
const portfolio = document.querySelector("#portfolio");

// Header
const navList = header.querySelector("ul");
const navLinks = header.querySelectorAll("a");

// Intro section
const intro = document.querySelector(".intsssro");
const profileImage = document.querySelector("#my_iamge");
const name = document.querySelector(".name");
const age = document.querySelector(".age");
const generalDescription = document.querySelector(".gen_des");
const skillsList = document.querySelector("#skills");
const skills = document.querySelectorAll(".skill");

// Portfolio sections
const experience = document.querySelector("#experience");

// Achievements
const achievementHeading = portfolio.querySelectorAll("h2")[0];
const achievement = document.querySelector(".acheavements");
const achievementList = achievement.querySelector("ul");
const achievementItems = achievement.querySelectorAll("li");

// Certifications
const certificationHeading = portfolio.querySelectorAll("h2")[1];
const certifications = document.querySelector(".certifications");
const certificationAnchors = certifications.querySelectorAll(".cert_anchor");
const certificationCards = certifications.querySelectorAll(".cert_card");
//const certificationLeft = certifications.querySelectorAll(".left");
//const certificationRight = certifications.querySelectorAll(".right");
const certificationLogos = certifications.querySelectorAll(".cert_logo");
const certificationNames = certifications.querySelectorAll(".cert_name");
console.log(certificationNames)

const certificationDates = certifications.querySelectorAll(".cert_date");

// project
const projectHeading = portfolio.querySelectorAll("h2")[2];
const project = document.querySelector(".projects");
const projectAnchors = project.querySelectorAll(".project_anchor");
const projectArticles = project.querySelectorAll("article");
const projectPreviews = project.querySelectorAll(".project_prev");
const projectHeaders = project.querySelectorAll(".project_header");
const projectDescriptions = project.querySelectorAll(".project_des");

// All horizontal rules
const horizontalRules = document.querySelectorAll("hr");
// All headings
const headings = document.querySelectorAll("h2");
// All images
const images = document.querySelectorAll("img");
// All paragraphs
const paragraphs = document.querySelectorAll("p");
// All lists and list items
const allLists = document.querySelectorAll("ul");
const allListItems = document.querySelectorAll("li");

// All anchors
const allAnchors = document.querySelectorAll("a");

document.querySelectorAll(".skill").forEach(li=>{
    li.style.display = "none"
})
achievementItems.forEach((li)=>{
    li.style.display = "none"
})

certificationCards.forEach(e => {
    e.style.display = "none"
});
projectArticles.forEach(e=>{
    e.style.display = "none"
})

fetch("./personal.json")
.then((a)=>{
    return a.json()
})
.then((data)=>{
    console.log(data)
document.querySelector("#my_image").setAttribute("src" , data.personal.myImgURL)
generalDescription.innerText = data.personal.description
data.personal.slills.forEach((sk, index)=>{
document.querySelectorAll(".skill")[index].style.display = "flex"
document.querySelectorAll(".skill")[index].innerText = sk;
})
data.acheavements.forEach((ac, index)=>{
achievementItems[index].style.display= "flex"
achievementItems[index].innerText = ac
})

data.certs.forEach((cert, index)=>{
    certificationCards[index].style.display = "flex"
    certificationDates[index].innerText = cert.certDate; 
   // certificationHeading[index].innerText = ; 
    certificationAnchors[index].setAttribute("href", cert.anchorURL)
    certificationLogos[index].setAttribute("src", cert.imageURL)
    certificationNames[index].innerText = cert.certName
})

data.projects.forEach((proj, index) => {
    projectArticles[index].style.display = "flex";
    projectAnchors[index].setAttribute("href" , proj.anchorURL);
    projectAnchors[index].setAttribute("target" , "_blank");
    projectHeaders[index].innerText = proj.project_title;
    projectDescriptions[index].innerText = proj.project_Description;
    projectPreviews[index].setAttribute("src", proj.imageURL);
});

})



}catch(e){ console.log(e)}
