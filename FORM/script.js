let f=document.getElementById("for")
let u=document.getElementById("user")
let el=document.getElementById("email")
let p=document.getElementById("pass")
let cp=document.getElementById("cpass")

// add event:
f.addEventListener('submit',(e)=>{
  // prevent from submit with wrong details :
  if(!valid()){
    e.preventDefault();
  }
  
  
})

function valid(){
    let uv=u.value.trim();
    let ev=el.value.trim();
    let pv=p.value.trim();
    let cpv=cp.value.trim();
    let s=true;
    if(uv===""){
        s=false;
        error(u,"UserName Is Required!");
    }
    else{
        sucs(u);
    }
    if(ev===""){
        s=false;
        error(el,"Email Is Required!");
    }
    else if(!validateEmail(ev)){
        s=false;
        error(el,"Email Format Is Wrong!");
    }
    else{
        sucs(el);
    }

    if(pv===""){
        s=false;
        error(p,"Password Is Required");
    } 
    else if(pv.length<8){
        s=false;
        error(p,"Length Must be atleast 8 characters!");
    }
    else{
        sucs(p);
    }

    if(cpv===""){
        s=false;
        error(cp,"Confirm Password Is Required")
    }
    else if(cpv!=pv){
        s=false;
        error(cp,"Password is Mismatch!");
    }
    else{
        sucs(cp);
    }
    return s;
}

function error(obj,msg){
    let inn=obj.parentElement;
    let er=inn.querySelector(".er");
    er.innerText=msg;
    // to add a class from script to html :
    inn.classList.add("fail");
    // if they give correct and then later give wrong:
    inn.classList.remove("success");
}

function sucs(ele){
    let inn=ele.parentElement;
    let er=inn.querySelector(".er");
    er.innerText="";
    // to add a class from script to html :
    inn.classList.add("success");
    // remove error class :
    inn.classList.remove("fail");
}

// check email is correct :
const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
};
