export type Product = {id:string;name:string;model:string;brand:string;category:string;type:string;price:number;image:string;description:string;specs:Record<string,string>;included:string[];available:boolean;featured:boolean;deal:boolean;added:number};
export type CartItem = {id:string;quantity:number};
