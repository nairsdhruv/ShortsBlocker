function shortsBlocker(){
    if(window.location.pathname.startsWith("/shorts")){
        window.location.replace("https://www.youtube.com");
    }else{
        console.log("searching for yt shorts to block ")
    }
}

shortsBlocker();
setInterval(shortsBlocker, 500);
