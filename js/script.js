window.addEventListener("scroll", function(){
    if(window.scrollY>50){
        document.body.classList.add("hide-top");
    }else{
        document.body.classList.remove("hide-top");
    }
});
window.addEventListener("DOMContentLoaded", function () {
    let btn = document.getElementById("backToTop");

    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            btn.style.display = "block";
        } else {
            btn.style.display = "none";
        }
    });

    btn.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});
function search() {
    let keyword = document.getElementById("searchInput").value;
    
    if(keyword.trim() === ""){
        alert("Nhập từ khóa đi!");
        return;
    }

    alert("Bạn tìm: " + keyword);
}