let questions = [
    "Em có iuu anh hông:3",
    "Em nghỉ kĩ chuaa",
    "Hỏng iu anh hiệc saooo",
    "Cho em chọn lại ớ",
    "Anh buồn quá dii..",
    "Em dễ thương, mà hỏng iu anh",
    "Em oi, anh khóc nhaa",
    "Anh nhớ em qua, em có iu anh hong",
    "Chua nhớ, chua iuu anh nuaa",
    "Anh yêu em nhieu lam aa"
];

let gifs = [
    "https://khoinguonsangtao.vn/wp-content/uploads/2022/08/hinh-dong-tinh-yeu-cuc-cute.gif",
    "https://www.pbh2.com/wordpress/wp-content/uploads/2013/05/cutest-cat-gifs-meow.gif",
    "https://tse4.mm.bing.net/th/id/OIP.wgEOtBPpIllW_bc3H0WRpQHaDo?pid=Api&P=0&h=180",
    "https://media1.tenor.com/images/f8e20ca109268aabd9650176b504b5b5/tenor.gif?itemid=14900817",
    "https://haycafe.vn/wp-content/uploads/2021/11/anh-dong-cute-kho-tinh-ngau.gif",
    "https://img4.thuthuatphanmem.vn/uploads/2020/08/29/hinh-anh-dong-tho-cute_105546361.gif",
    "http://petxinh.weebly.com/uploads/1/3/1/7/131737961/6e42a05041329f8571063dedb368f21b.gif",
    "https://scr.vn/wp-content/uploads/2020/07/h%C3%ACnh-%C4%91%E1%BB%99ng-cho-powerpoint-2.gif",
    "https://img4.thuthuatphanmem.vn/uploads/2020/08/29/hinh-anh-dong-cute-ngo-nghinh_105546157.gif",
    "https://bizweb.dktcdn.net/100/438/408/files/khoc-meme-yody-vn-22.jpg?v=1687938485152"
];

let current = 0;
let size = 20;

function handleClick() {

    if (current < questions.length - 1) {

        current++;
        document.getElementById("question").innerText = questions[current];
        document.getElementById("gif").src = gifs[current];

        size += 15;
        let yesBtn = document.getElementById("yesBtn");
        yesBtn.style.fontSize = size + "px";
        yesBtn.style.padding =
            (15 + size/4) + "px " + (30 + size/3) + "px";

    } else {
        showFinalHeart();
    }
}

function showFinalHeart() {

    document.querySelector(".container").style.display = "none";

    let heart = document.getElementById("finalHeart");
    let text = document.getElementById("finalText");

    heart.style.display = "block";

    let scale = 0;
    let grow = setInterval(() => {
        scale += 0.1;
        heart.style.transform =
            `translate(-50%, -50%) scale(${scale})`;

        if (scale >= 5) {
            clearInterval(grow);
            heart.innerHTML = "";
            text.style.display = "block";
        }

    }, 50);
}

/* Tạo tim bay */
function createHearts() {
    let heart = document.createElement("span");
    heart.innerHTML = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    heart.style.animationDuration = (Math.random() * 3 + 3) + "s";

    document.querySelector(".hearts-bg").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHearts, 300);