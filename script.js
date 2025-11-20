const intro = document.getElementById("introVideo");
const presentation = document.getElementById("presentationVideo");
const menu = document.getElementById("languageMenu");
const title = document.getElementById("title");
const drum = document.getElementById("drumSound");

// Cho tiếng trống lớn hơn nếu muốn
// drum.volume = 1.0;

// =======================
// INTRO – PHÁT TIẾNG TRỐNG
// =======================
intro.addEventListener("play", () => {
    drum.currentTime = 0;
    drum.play();
});

// Lặp lại tiếng trống theo intro
intro.addEventListener("ended", () => {
    drum.currentTime = 0;
    drum.play();
});

// ============= KHI ẤN VÀO INTRO =============
intro.addEventListener("pointerdown", () => {
    menu.style.display = "flex";
    intro.pause();
    drum.pause();
});

// ============= CHẠY THUYẾT TRÌNH =============
function playPresentation(file) {

    menu.style.display = "none";
    title.style.display = "none";

    intro.classList.remove("active");
    presentation.classList.add("active");

    presentation.src = file;
    presentation.currentTime = 0;
    presentation.play();

    presentation.onended = () => {
        returnToIntro();
    };
}

// ============= QUAY LẠI INTRO =============
function returnToIntro() {

    presentation.pause();
    presentation.classList.remove("active");

    intro.classList.add("active");
    title.style.display = "block";
    intro.play();

    drum.currentTime = 0;
    drum.play();
}
