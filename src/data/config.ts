// Replace only with verified business information. Empty values disable transmission.
export const business = {
 name:'AB Gadgets', slogan:'POWERING YOUR DIGITAL WORLD.',location:'Bulawayo, Zimbabwe',
 phone:'',whatsapp:'',email:'',address:'',hours:'',mapEmbedUrl:'',
 socials:[] as {name:string;url:string}[],
 newsletterEndpoint:'', enquiryEndpoint:'',
 announcement:'Business and bulk technology enquiries welcome',
 siteUrl:'https://andrewmadume.github.io/ab-gadgets/',
};
export const money = (n:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2}).format(n);
export const asset = (name:string)=>`${import.meta.env.BASE_URL}images/${name}.jpg`;
